import { COLOURS, LABEL_TOP, MARGIN, WIDTH, brandLayer, compose, escapePango, fitText, labelLayer, overlay, renderText } from "./shared.js";

const TITLE_TOP = 200;
const RULE_TOP = 360;
const COUNT_TOP = 386;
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

	if (descriptionImage) {
		layers.push({
			input: descriptionImage.image,
			top: TITLE_TOP + titleImage.height + 18,
			left: MARGIN,
		});
	}

	return layers;
}

function collectionCount(count, unit, accent) {
	const countMarkup = `<span foreground="${accent.accent}" font_desc="Work Sans Bold 28">${count}</span>`;
	const unitMarkup = `<span foreground="${COLOURS.muted}">${escapePango(unit)}</span>`;
	return renderText(`${countMarkup} ${unitMarkup}`, "Work Sans 28", 400);
}

function ledgerRule(accent) {
	const line = `<line x1="${MARGIN}" y1="${RULE_TOP}" x2="${WIDTH - MARGIN}" y2="${RULE_TOP}" stroke="${accent}" stroke-opacity="0.55" stroke-width="2"/>`;
	return overlay(line);
}

export async function collectionCard({ kind, unit, title, description, section, count, accent }) {
	const [header, brand, rule, countLine] = await Promise.all([
		collectionHeader({ kind, section, title, description, accent }),
		brandLayer(),
		ledgerRule(accent.accent),
		collectionCount(count, unit, accent),
	]);

	return compose([{ input: rule }, ...header, { input: countLine, top: COUNT_TOP, left: MARGIN }, { input: brand, top: FOOTER_TOP, left: MARGIN }], accent);
}
