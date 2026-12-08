import sharp from "sharp";
import { ACCENTS, COLOURS, HEIGHT, WIDTH, composeCard, fitDescription, fitHeading, labelLayer, stackLayers } from "./shared.js";
import { backgroundPath } from "./portfolio-image.js";

const ACCENT = ACCENTS.amber;
const DESCRIPTION_GAP = 18;

const SCRIM = `
	<svg width="${WIDTH}" height="${HEIGHT}">
		<defs>
			<linearGradient id="side" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0" stop-color="${COLOURS.background}" stop-opacity="0.94"/>
				<stop offset="0.5" stop-color="${COLOURS.background}" stop-opacity="0.88"/>
				<stop offset="0.72" stop-color="${COLOURS.background}" stop-opacity="0.7"/>
				<stop offset="1" stop-color="${COLOURS.background}" stop-opacity="0.25"/>
			</linearGradient>
			<linearGradient id="top" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="${COLOURS.background}" stop-opacity="0.7"/>
				<stop offset="0.3" stop-color="${COLOURS.background}" stop-opacity="0"/>
			</linearGradient>
			<linearGradient id="bottom" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0.62" stop-color="${COLOURS.background}" stop-opacity="0"/>
				<stop offset="1" stop-color="${COLOURS.background}" stop-opacity="0.75"/>
			</linearGradient>
		</defs>
		<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#side)"/>
		<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#top)"/>
		<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bottom)"/>
		<rect x="0.5" y="0.5" width="${WIDTH - 1}" height="${HEIGHT - 1}" fill="none" stroke="#ffffff" stroke-opacity="0.08"/>
	</svg>
`;

async function renderBackground(source) {
	return sharp(source)
		.rotate()
		.resize(WIDTH, HEIGHT, { fit: "cover", position: "attention" })
		.composite([{ input: Buffer.from(SCRIM) }])
		.png()
		.toBuffer();
}

export default async function portfolioCard(post) {
	const name = await post.file_name;
	const source = backgroundPath(name);

	const [title, description] = await Promise.all([post.title, post.og_description || post.description]);
	const [label, titleImage, descriptionImage, background] = await Promise.all([
		labelLayer(ACCENT.accent, "PORTFOLIO"),
		fitHeading(title, { sizes: [84, 76, 68, 60, 52], width: 720, maxHeight: 158 }),
		description ? fitDescription(description, { sizes: [28, 26, 24], width: 720, maxHeight: 64 }) : undefined,
		source ? renderBackground(source) : undefined,
	]);

	const content = stackLayers([{ layer: titleImage }, ...(descriptionImage ? [{ layer: descriptionImage, gap: DESCRIPTION_GAP }] : [])]);

	return composeCard({ accent: ACCENT, label, content, background, format: "webp" });
}
