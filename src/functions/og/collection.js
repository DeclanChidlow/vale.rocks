import { BRAND_TOP, COLOURS, LABEL_TOP, MARGIN, WIDTH, brandAlignedTop, brandLayer, compose, contentTop, escapePango, fitText, labelLayer, renderRightText } from "./shared.js";

const DESCRIPTION_GAP = 18;

async function collectionHeader({ kind, section, title, description, accent }) {
	const [label, titleImage, descriptionImage] = await Promise.all([
		labelLayer(accent.accent, kind, section),
		fitText(title, {
			colour: COLOURS.brightWhite,
			sizes: [84, 76, 68, 60],
			width: 720,
			maxHeight: 100,
		}),
		description
			? fitText(description, {
					colour: COLOURS.muted,
					weight: "",
					sizes: [28, 26, 24],
					width: 720,
					maxHeight: 64,
				})
			: undefined,
	]);

	const blockHeight = titleImage.height + (descriptionImage ? DESCRIPTION_GAP + descriptionImage.height : 0);
	const blockTop = contentTop(blockHeight);
	const layers = [
		{ input: label, top: LABEL_TOP, left: MARGIN },
		{ input: titleImage.image, top: blockTop, left: MARGIN },
	];
	if (descriptionImage) {
		const top = blockTop + titleImage.height + DESCRIPTION_GAP;
		layers.push({
			input: descriptionImage.image,
			top,
			left: MARGIN,
		});
	}

	return layers;
}

function collectionCount(count, unit) {
	const countMarkup = `<span foreground="${COLOURS.muted}" font_desc="Work Sans Bold 25">${count}</span>`;
	const unitMarkup = `<span foreground="${COLOURS.muted}">${escapePango(unit.toUpperCase())}</span>`;
	return renderRightText(`${countMarkup} ${unitMarkup}`, "Work Sans 25", 400);
}

export async function collectionCard({ kind, unit, title, description, section, count, accent }) {
	const [layers, brand, countLine] = await Promise.all([collectionHeader({ kind, section, title, description, accent }), brandLayer(), collectionCount(count, unit)]);
	const countTop = await brandAlignedTop(countLine.image);

	return compose([...layers, { input: countLine.image, top: countTop, left: WIDTH - MARGIN - countLine.width }, { input: brand, top: BRAND_TOP, left: MARGIN }], accent);
}
