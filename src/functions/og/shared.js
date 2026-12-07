import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { COLOURS } from "./palette.js";

export { ACCENTS, COLOURS } from "./palette.js";

export const WIDTH = 1200;
const HEIGHT = 630;
export const MARGIN = 85;
export const CONTENT_WIDTH = WIDTH - MARGIN * 2;
export const LABEL_TOP = 56;
export const BRAND_TOP = 548;
export const TITLE_SIZES = [68, 62, 56, 50, 44];
export const TITLE_MAX_HEIGHT = 158;

export function contentTop(height) {
	return Math.round(120 + Math.max(0, (400 - height) / 2));
}

const FONT = fileURLToPath(new URL("../../assets/typefaces/WorkSans.woff2", import.meta.url));
const BASE_WEIGHT = 430;

const DOTS = [
	[72, 50],
	[565, 51],
	[627, 51],
	[688, 51],
	[750, 51],
	[1120, 51],
	[72, 112],
	[380, 113],
	[503, 113],
	[565, 113],
	[1058, 113],
	[1120, 113],
	[1182, 113],
	[72, 175],
	[133, 175],
	[257, 175],
	[318, 175],
	[380, 174],
	[565, 175],
	[627, 175],
	[10, 237],
	[72, 237],
	[133, 237],
	[257, 237],
	[1058, 237],
	[10, 298],
	[72, 298],
	[133, 298],
	[257, 298],
	[997, 298],
	[811, 421],
	[873, 421],
	[935, 421],
	[1058, 421],
	[1119, 421],
	[10, 422],
	[72, 422],
	[133, 422],
	[10, 483],
	[133, 483],
	[565, 483],
	[627, 483],
	[688, 483],
	[750, 483],
	[811, 483],
	[1119, 483],
	[1119, 544],
	[10, 545],
	[72, 545],
	[133, 545],
	[503, 545],
	[688, 545],
	[10, 607],
	[72, 607],
	[380, 607],
	[442, 607],
	[503, 607],
	[627, 607],
];

const COMMAS = [
	[627, 113],
	[689, 113],
	[10, 175],
];

const backgroundCache = new Map();
const staticTextCache = new Map();
let commaLayerCache;

async function commaLayer() {
	if (!commaLayerCache) {
		const image = await sharp({
			text: {
				text: `<span foreground="${COLOURS.dot}">,</span>`,
				font: "Work Sans 60",
				fontfile: FONT,
				rgba: true,
			},
		})
			.trim()
			.png()
			.toBuffer();
		const { width, height } = await sharp(image).metadata();
		commaLayerCache = { image, width, height };
	}
	return commaLayerCache;
}

async function renderBackground(accent) {
	const dots = DOTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${COLOURS.dot}"/>`).join("");
	const svg = `
		<svg width="${WIDTH}" height="${HEIGHT}">
			<defs>
				<linearGradient id="wash" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stop-color="${COLOURS.background}"/>
					<stop offset="1" stop-color="${accent.wash}"/>
				</linearGradient>
			</defs>
			<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#wash)"/>
			${dots}
			<rect x="0.5" y="0.5" width="${WIDTH - 1}" height="${HEIGHT - 1}" fill="none" stroke="#ffffff" stroke-opacity="0.05"/>
		</svg>
	`;
	const base = await sharp(Buffer.from(svg)).png().toBuffer();
	const comma = await commaLayer();
	const layers = COMMAS.map(([x, y]) => ({
		input: comma.image,
		left: Math.round(x - comma.width / 2),
		top: Math.round(y - comma.height * 0.3),
	}));
	return sharp(base).composite(layers).png().toBuffer();
}

function background(accent) {
	const key = `${accent.accent}|${accent.wash}`;
	if (!backgroundCache.has(key)) {
		backgroundCache.set(key, renderBackground(accent));
	}
	return backgroundCache.get(key);
}

export function escapePango(value) {
	return String(value ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

export async function renderText(markup, font, width, options = {}) {
	const { align = "left" } = options;
	const hasWeight = /\b(?:Bold|Semi-?Bold|Medium|Light|Book|Black|Heavy|Thin|[1-9]00)\b/i.test(font);
	const text = hasWeight ? markup : `<span weight="${BASE_WEIGHT}">${markup}</span>`;
	return sharp({
		text: {
			text,
			font,
			fontfile: FONT,
			rgba: true,
			width,
			align,
			wrap: "word",
		},
	})
		.png()
		.toBuffer();
}

export async function renderRightText(markup, font, width, options = {}) {
	const image = await renderText(markup, font, width, {
		...options,
		align: "right",
	});
	const { width: imageWidth } = await sharp(image).metadata();
	return { image, width: imageWidth };
}

export async function fitText(text, options) {
	const { colour, family = "Work Sans", weight = "Bold", sizes, width = CONTENT_WIDTH, maxHeight = TITLE_MAX_HEIGHT, align = "left" } = options;

	let last;
	for (const size of sizes) {
		const font = `${family} ${weight ? `${weight} ` : ""}${size}`;
		const image = await renderText(`<span foreground="${colour}">${escapePango(text)}</span>`, font, width, { align });
		const { height } = await sharp(image).metadata();
		last = { image, height, size };
		if (height <= maxHeight) break;
	}
	return last;
}

function cachedText(key, factory) {
	if (!staticTextCache.has(key)) {
		staticTextCache.set(key, factory());
	}
	return staticTextCache.get(key);
}

export function labelLayer(accent, primary, secondary = "", separator = "\u2002") {
	const key = `label|${accent}|${primary}|${secondary}|${separator}`;
	return cachedText(key, () => {
		const primaryMarkup = `<span foreground="${accent}" font_desc="Work Sans Bold 25">${escapePango(primary)}</span>`;
		const secondaryMarkup = secondary ? `<span foreground="${COLOURS.muted}" font_desc="Work Sans Bold 25" style="italic">${escapePango(separator)}${escapePango(secondary)}</span>` : "";
		return renderText(primaryMarkup + secondaryMarkup, "Work Sans 20", 1000);
	});
}

const BRAND_BLUR = 5.0;
const BRAND_BLUR_PADDING = Math.ceil(BRAND_BLUR * 3);
const BRAND_MARKUP = `<span foreground="${COLOURS.muted}" font_desc="Work Sans Bold 37">VALE.ROCKS</span>`;
const BRAND_NAME_MARKUP = `<span foreground="${COLOURS.brightWhite}" font_desc="Work Sans Bold 37">VALE</span>`;

async function horizontalBlur(image) {
	const { width, height } = await sharp(image).metadata();
	const padding = BRAND_BLUR_PADDING;
	const svg = `
		<svg width="${width + padding * 2}" height="${height + padding * 2}">
			<defs>
				<filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
					<feGaussianBlur stdDeviation="${BRAND_BLUR} 0"/>
				</filter>
			</defs>
			<image href="data:image/png;base64,${image.toString("base64")}" x="${padding}" y="${padding}" width="${width}" height="${height}" filter="url(#blur)"/>
		</svg>
	`;
	return sharp(Buffer.from(svg)).png().toBuffer();
}

async function renderBrand() {
	const [brand, name] = await Promise.all([renderText(BRAND_MARKUP, "Work Sans 37", 500), renderText(BRAND_NAME_MARKUP, "Work Sans 37", 500)]);
	const { width, height } = await sharp(brand).metadata();
	const blurredBrand = await horizontalBlur(brand);
	const padding = BRAND_BLUR_PADDING;
	const canvas = await sharp({
		create: {
			width: width + padding * 2,
			height: height + padding * 2,
			channels: 4,
			background: { r: 0, g: 0, b: 0, alpha: 0 },
		},
	})
		.composite([
			{ input: blurredBrand, left: 0, top: 0 },
			{ input: name, left: padding, top: padding },
		])
		.png()
		.toBuffer();

	return sharp(canvas)
		.extract({
			left: padding,
			top: padding,
			width: width + padding,
			height,
		})
		.png()
		.toBuffer();
}

export function brandLayer() {
	return cachedText("brand", renderBrand);
}

export async function brandAlignedTop(image) {
	const brand = await brandLayer();
	const [brandMeta, imageMeta] = await Promise.all([sharp(brand).metadata(), sharp(image).metadata()]);
	return BRAND_TOP + brandMeta.height - imageMeta.height;
}

export async function compose(layers, accent) {
	for (const [index, layer] of layers.entries()) {
		if (!layer?.input) {
			throw new TypeError(`Open Graph layer ${index} has no input.`);
		}
	}
	const output = await sharp(await background(accent))
		.composite(layers)
		.webp({ quality: 82, effort: 4 })
		.toBuffer();
	return new Uint8Array(output);
}
