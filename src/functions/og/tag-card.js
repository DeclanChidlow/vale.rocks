import sharp from "sharp";
import {
	ACCENTS,
	BRAND_TOP,
	COLOURS,
	CONTENT_WIDTH,
	LABEL_TOP,
	MARGIN,
	WIDTH,
	brandAlignedTop,
	brandLayer,
	compose,
	contentTop,
	escapePango,
	fitText,
	labelLayer,
	renderRightText,
	renderText,
} from "./shared.js";

const ACCENT = ACCENTS.grey;
const TAG_TEXT_COLOUR = COLOURS.brightWhite;
const TEXT_SIZES = [84, 78, 72, 66, 60, 54];
const TEXT_GAP = 40;
const RIGHT_PADDING = 48;
const BLOCK_PADDING = 42;
const POINT_WIDTH = 62;
const HOLE_RADIUS = 12;
const HOLE_CENTER = 42;
const CORNER_RADIUS = 18;
const DESCRIPTION_GAP = 28;

async function fittedText(text) {
	let last;
	for (const size of TEXT_SIZES) {
		const rendered = await renderText(`<span foreground="${TAG_TEXT_COLOUR}">${escapePango(text)}</span>`, `Work Sans Bold ${size}`);
		const image = await sharp(rendered).trim().png().toBuffer();
		const { width, height } = await sharp(image).metadata();
		last = { image, width, height };
		if (TEXT_GAP + POINT_WIDTH + width + RIGHT_PADDING <= CONTENT_WIDTH) break;
	}
	return last;
}

function tagShape({ width, height, text }) {
	const inset = 2;
	const top = inset;
	const bottom = height - inset;
	const right = width - inset;
	const middle = height / 2;
	const radius = Math.min(CORNER_RADIUS, (bottom - top) / 2);
	const hole = HOLE_RADIUS;

	const outline = [
		`M ${POINT_WIDTH} ${top}`,
		`H ${right - radius}`,
		`Q ${right} ${top} ${right} ${top + radius}`,
		`V ${bottom - radius}`,
		`Q ${right} ${bottom} ${right - radius} ${bottom}`,
		`H ${POINT_WIDTH}`,
		`L ${inset} ${middle}`,
		"Z",
	].join(" ");

	const holePath = [`M ${HOLE_CENTER + hole} ${middle}`, `A ${hole} ${hole} 0 1 0 ${HOLE_CENTER - hole} ${middle}`, `A ${hole} ${hole} 0 1 0 ${HOLE_CENTER + hole} ${middle}`, "Z"].join(" ");

	const svg = `
		<svg width="${width}" height="${height}">
			<path d="${outline} ${holePath}" fill="${ACCENT.accent}" fill-rule="evenodd"/>
		</svg>
	`;

	return sharp(Buffer.from(svg))
		.composite([
			{
				input: text.image,
				left: POINT_WIDTH + TEXT_GAP,
				top: Math.round((height - text.height) / 2),
			},
		])
		.png()
		.toBuffer();
}

async function tagLayer(name) {
	const text = await fittedText(name);
	const width = POINT_WIDTH + TEXT_GAP + text.width + RIGHT_PADDING;
	const height = text.height + BLOCK_PADDING * 2;
	const image = await tagShape({ width, height, text });
	return { image, width, height };
}

async function titleLayer(title) {
	return fitText(title, {
		colour: COLOURS.brightWhite,
		sizes: [84, 76, 68, 60],
		width: 720,
		maxHeight: 100,
	});
}

async function countLayer(count, unit) {
	const countMarkup = `<span foreground="${COLOURS.muted}" font_desc="Work Sans Bold 25">${count}</span>`;
	const unitMarkup = `<span foreground="${COLOURS.muted}">${escapePango(unit.toUpperCase())}</span>`;
	return renderRightText(`${countMarkup} ${unitMarkup}`, "Work Sans 25", 400);
}

export default async function tagCard({ name, description, info, count, unit = "items", prefix = "#", kind = "TAG", shape = true }) {
	const [resolvedInfo, resolvedCount] = await Promise.all([info, count]);
	const descriptionText = await (description ?? resolvedInfo?.short_description);

	const [label, content, brand, countLine] = await Promise.all([
		labelLayer(COLOURS.muted, kind),
		shape ? tagLayer(`${prefix}${name}`) : titleLayer(name),
		brandLayer(),
		countLayer(resolvedCount, unit),
	]);

	const descriptionImage = descriptionText
		? await fitText(descriptionText, {
				colour: COLOURS.muted,
				weight: "",
				sizes: [30, 27, 24],
				width: 900,
				maxHeight: 66,
			})
		: undefined;

	const blockHeight = content.height + (descriptionImage ? DESCRIPTION_GAP + descriptionImage.height : 0);
	const blockTop = contentTop(blockHeight);
	const countTop = await brandAlignedTop(countLine.image);

	const layers = [
		{ input: label, top: LABEL_TOP, left: MARGIN },
		{ input: content.image, top: blockTop, left: MARGIN },
		{ input: brand, top: BRAND_TOP, left: MARGIN },
		{ input: countLine.image, top: countTop, left: WIDTH - MARGIN - countLine.width },
	];

	if (descriptionImage) {
		layers.push({
			input: descriptionImage.image,
			top: blockTop + content.height + DESCRIPTION_GAP,
			left: MARGIN,
		});
	}

	return compose(layers, ACCENT);
}
