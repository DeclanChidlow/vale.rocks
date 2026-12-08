import fs from "node:fs";
import { fileURLToPath } from "node:url";

const CSS_FILE = fileURLToPath(new URL("../../assets/styles/base/body.css", import.meta.url));

// Read the site palette at build time; Sharp and Pango need sRGB, not oklch().
const css = fs.readFileSync(CSS_FILE, "utf8");
const variables = new Map();

for (const match of css.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
	const colour = parseColour(match[2]);
	if (colour) variables.set(match[1], colour);
}

function requireVariable(name) {
	const colour = variables.get(name);
	if (!colour) {
		throw new Error(`OG palette: --${name} is missing from ${CSS_FILE} or is not a supported colour.`);
	}
	return colour;
}

function parseColour(value) {
	const text = value.trim().replace(/\s*!important$/i, "");
	const oklch = /^oklch\(([^)]+)\)$/i.exec(text);
	return oklch ? parseOklch(oklch[1]) : undefined;
}

function parseOklch(body) {
	const parts = body.trim().split(/\s+/);
	if (parts.length < 3) return undefined;

	const lightness = parts[0].endsWith("%") ? parseFloat(parts[0]) / 100 : parseFloat(parts[0]);
	const chroma = parseFloat(parts[1]);
	const hue = parseFloat(parts[2]);
	if (![lightness, chroma, hue].every(Number.isFinite)) return undefined;

	return makeColour(...oklchToSrgb(lightness, chroma, hue));
}

function makeColour(r, g, b) {
	const channels = [r, g, b].map((channel) => Math.max(0, Math.min(255, Math.round(channel))));
	return { hex: rgbToHex(...channels) };
}

function rgbToHex(r, g, b) {
	return `#${[r, g, b].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function hexToRgb(hex) {
	return [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16));
}

function mixHex(a, b, weight) {
	const first = hexToRgb(a);
	const second = hexToRgb(b);
	const channels = first.map((channel, index) => Math.round(channel * weight + second[index] * (1 - weight)));
	return rgbToHex(...channels);
}

function oklchToSrgb(lightness, chroma, hue) {
	const radians = (hue * Math.PI) / 180;
	const a = chroma * Math.cos(radians);
	const b = chroma * Math.sin(radians);

	const l = lightness + 0.3963377774 * a + 0.2158037573 * b;
	const m = lightness - 0.1055613458 * a - 0.0638541728 * b;
	const s = lightness - 0.0894841775 * a - 1.291485548 * b;

	const l3 = l ** 3;
	const m3 = m ** 3;
	const s3 = s ** 3;

	const red = 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
	const green = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
	const blue = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

	return [red, green, blue].map(linearToSrgb).map((channel) => channel * 255);
}

function linearToSrgb(channel) {
	return channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;
}

const black = requireVariable("black");
const white = requireVariable("white");
const brightWhite = requireVariable("bright_white");
const brightGrey = requireVariable("bright_grey");

export const COLOURS = {
	brightWhite: brightWhite.hex,
	muted: white.hex,
	background: black.hex,
	dot: brightGrey.hex,
};

function accent(variable) {
	const colour = requireVariable(variable);
	return {
		accent: colour.hex,
		wash: mixHex(colour.hex, black.hex, 0.25),
	};
}

export const ACCENTS = {
	magenta: accent("magenta"),
	red: accent("red"),
	green: accent("green"),
	blue: accent("blue"),
	cyan: accent("cyan"),
	amber: accent("orange"),
	grey: accent("grey"),
};
