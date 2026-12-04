import { COLOURS, LABEL_TOP, MARGIN, WIDTH, brandLayer, compose, escapePango, fitText, labelLayer, overlay, renderText } from "./shared.js";

const TITLE_TOP = 200;
const DESCRIPTION_GAP = 18;
const RULE_GAP = 24;
const COUNT_GAP = 26;
const FOOTER_TOP = 556;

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

	const layers = [
		{ input: label, top: LABEL_TOP, left: MARGIN },
		{ input: titleImage.image, top: TITLE_TOP, left: MARGIN },
	];
	let bottom = TITLE_TOP + titleImage.height;

	if (descriptionImage) {
		const top = bottom + DESCRIPTION_GAP;
		layers.push({
			input: descriptionImage.image,
			top,
			left: MARGIN,
		});
		bottom = top + descriptionImage.height;
	}

	return { layers, bottom };
}

function collectionCount(count, unit, accent) {
	const countMarkup = `<span foreground="${accent.accent}" font_desc="Work Sans Bold 28">${count}</span>`;
	const unitMarkup = `<span foreground="${COLOURS.muted}">${escapePango(unit)}</span>`;
	return renderText(`${countMarkup} ${unitMarkup}`, "Work Sans 28", 400);
}

function ledgerRule(accent, top) {
	const line = `<line x1="${MARGIN}" y1="${top}" x2="${WIDTH - MARGIN}" y2="${top}" stroke="${accent}" stroke-opacity="0.55" stroke-width="2"/>`;
	return overlay(line);
}

export async function collectionCard({ kind, unit, title, description, section, count, accent }) {
	const [header, brand, countLine] = await Promise.all([collectionHeader({ kind, section, title, description, accent }), brandLayer(), collectionCount(count, unit, accent)]);
	const ruleTop = header.bottom + RULE_GAP;
	const countTop = ruleTop + COUNT_GAP;
	const rule = await ledgerRule(accent.accent, ruleTop);

	return compose([{ input: rule }, ...header.layers, { input: countLine, top: countTop, left: MARGIN }, { input: brand, top: FOOTER_TOP, left: MARGIN }], accent);
}
