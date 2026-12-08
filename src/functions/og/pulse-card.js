import sharp from "sharp";
import { ACCENTS, COLOURS, WIDTH, composeCard, contentTop, labelLayer } from "./shared.js";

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
	const { data, info } = await sharp(Buffer.from(yearMarkup(svgYear)))
		.png()
		.toBuffer({ resolveWithObject: true });
	return { image: data, width: info.width, height: info.height };
}

export default async function pulseCard(pulse) {
	const svgYear = await pulse.svg_year;
	const [label, year] = await Promise.all([labelLayer(ACCENT.accent, "PULSE"), yearLayer(String(svgYear))]);
	const content = [
		{
			input: year.image,
			top: contentTop(year.height),
			left: Math.round((WIDTH - year.width) / 2),
		},
	];

	return composeCard({ accent: ACCENT, label, content });
}
