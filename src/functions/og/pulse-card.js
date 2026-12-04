import sharp from "sharp";
import { ACCENTS, BRAND_TOP, COLOURS, LABEL_TOP, MARGIN, WIDTH, brandLayer, compose, contentTop, labelLayer } from "./shared.js";

const ACCENT = ACCENTS.red;
const YEAR_WIDTH = 1000;

function yearMarkup(svgYear) {
	const viewBox = /viewBox="([^"]+)"/.exec(svgYear)?.[1];
	const [, , viewBoxWidth, viewBoxHeight] = viewBox?.split(/\s+/).map(Number) ?? [];
	const height = viewBoxWidth && viewBoxHeight ? Math.round((YEAR_WIDTH * viewBoxHeight) / viewBoxWidth) : 213;
	const attributes = `width="${YEAR_WIDTH}" height="${height}" fill="${COLOURS.brightWhite}"`;
	return svgYear.replace(/<svg\b([^>]*)>/, `<svg$1 ${attributes}>`);
}

async function yearLayer(svgYear) {
	return sharp(Buffer.from(yearMarkup(svgYear)))
		.png()
		.toBuffer();
}

export default async function pulseCard(pulse) {
	const svgYear = await pulse.svg_year;
	const [label, year, brand] = await Promise.all([labelLayer(ACCENT.accent, "PULSE"), yearLayer(String(svgYear)), brandLayer()]);
	const { width, height } = await sharp(year).metadata();
	const left = Math.round((WIDTH - width) / 2);
	const top = contentTop(height);

	return compose(
		[
			{ input: label, top: LABEL_TOP, left: MARGIN },
			{ input: year, top, left },
			{ input: brand, top: BRAND_TOP, left: MARGIN },
		],
		ACCENT,
	);
}
