import sharp from "sharp";
import { ACCENTS, COLOURS, WIDTH, composeCard, contentTop, escapePango, labelLayer, renderText } from "./shared.js";

const ACCENT = ACCENTS.red;
const YEAR_WIDTH = 1000;
const TITLE_WIDTH = 1000;
const TITLE_SIZES = [52, 48, 44, 40, 36];
const TITLE_GAP = 22;
const TITLE_MAX_HEIGHT = 64;

function yearMarkup(svgYear) {
	const viewBox = /viewBox="([^"]+)"/.exec(svgYear)?.[1];
	const [, , viewBoxWidth, viewBoxHeight] = viewBox?.split(/\s+/).map(Number) ?? [];
	const height = viewBoxWidth && viewBoxHeight ? Math.round((YEAR_WIDTH * viewBoxHeight) / viewBoxWidth) : 213;
	const attributes = `width="${YEAR_WIDTH}" height="${height}" fill="${COLOURS.background}"`;
	return svgYear.replace(/<svg\b([^>]*)>/, `<svg$1 ${attributes}>`);
}

async function yearLayer(svgYear) {
	const { data, info } = await sharp(Buffer.from(yearMarkup(svgYear)))
		.png()
		.toBuffer({ resolveWithObject: true });
	return { image: data, width: info.width, height: info.height };
}

async function titleLayer(title) {
	let last;
	for (const size of TITLE_SIZES) {
		const markup = `<span foreground="${COLOURS.background}" font_features="swsh">${escapePango(title)}</span>`;
		const rendered = await renderText(markup, `Work Sans Bold ${size}`, TITLE_WIDTH, { align: "center" });
		last = rendered;
		if (rendered.width <= TITLE_WIDTH && rendered.height <= TITLE_MAX_HEIGHT) break;
	}
	return last;
}

export default async function pulseCard(pulse) {
	const [svgYear, title] = await Promise.all([pulse.svg_year, pulse.title]);
	const [label, year, titleImage] = await Promise.all([labelLayer(COLOURS.background, "PULSE"), yearLayer(String(svgYear)), titleLayer(String(title))]);
	const top = contentTop(year.height + TITLE_GAP + titleImage.height);
	const content = [
		{
			input: year.image,
			top,
			left: Math.round((WIDTH - year.width) / 2),
		},
		{
			input: titleImage.image,
			top: top + year.height + TITLE_GAP,
			left: Math.round((WIDTH - titleImage.width) / 2),
		},
	];

	return composeCard({ accent: ACCENT, label, content, backgroundColour: ACCENT.accent, foreground: COLOURS.background });
}
