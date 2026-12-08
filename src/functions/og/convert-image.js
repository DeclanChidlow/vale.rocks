import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import microCard from "./micro-card.js";
import { COLOURS, HEIGHT, WIDTH } from "./shared.js";

const ORIGIN = "https://vale.rocks";
const FALLBACK = fileURLToPath(new URL("../../assets/og/standard.webp", import.meta.url));
const CACHE_DIR = fileURLToPath(new URL("../../../node_modules/.cache/vale-rocks-og/", import.meta.url));
const CACHE_VERSION = "1";
const SVG_RX = /\.svgz?$/i;
const converted = new Map();
const MAX_CONCURRENT = 8;
let active = 0;
const waiting = [];

function schedule(task) {
	return new Promise((resolve, reject) => {
		const run = () => {
			active++;
			task()
				.then(resolve, reject)
				.finally(() => {
					active--;
					waiting.shift()?.();
				});
		};

		if (active < MAX_CONCURRENT) run();
		else waiting.push(run);
	});
}

async function fetchImage(source) {
	let lastError;

	for (let attempt = 0; attempt < 2; attempt++) {
		try {
			const response = await fetch(source, {
				headers: {
					accept: "image/avif,image/webp,image/*,*/*;q=0.8",
					"user-agent": "vale.rocks OG card generator (+https://vale.rocks)",
				},
				signal: AbortSignal.timeout(15_000),
			});

			if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

			const contentType = response.headers.get("content-type") ?? "";
			if (/svg/i.test(contentType)) throw new Error("SVG sources are not supported");
			return Buffer.from(await response.arrayBuffer());
		} catch (error) {
			lastError = error;
			if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 750));
		}
	}

	throw lastError;
}

async function load(source) {
	const url = new URL(source);

	if (url.origin === ORIGIN) {
		if (SVG_RX.test(url.pathname)) throw new Error("SVG sources are not supported");
		const file = fileURLToPath(new URL(`../../${url.pathname.replace(/^\//, "")}`, import.meta.url));
		return fs.readFile(file);
	}

	return fetchImage(source);
}

async function convert(source) {
	const input = await load(source);
	const metadata = await sharp(input).metadata();

	if (metadata.format === "svg") throw new Error("SVG sources are not supported");
	if (metadata.width && metadata.height && Math.max(metadata.width, metadata.height) < 32) {
		throw new Error(`image is too small (${metadata.width}x${metadata.height})`);
	}

	return sharp(input)
		.rotate()
		.resize(WIDTH, HEIGHT, { fit: "cover", position: "attention" })
		.flatten({ background: COLOURS.background })
		.webp({ quality: 90, effort: 6, smartSubsample: true })
		.toBuffer();
}

async function fallback(micro) {
	try {
		const card = await microCard(micro);
		return await sharp(card).webp({ quality: 90, effort: 6, smartSubsample: true }).toBuffer();
	} catch {
		return fs.readFile(FALLBACK);
	}
}

export default async function convertImage(micro) {
	const source = await micro.image_source;
	if (!source) return undefined;

	if (converted.has(source)) return converted.get(source);

	const cacheFile = path.join(CACHE_DIR, `${createHash("sha256").update(`${CACHE_VERSION}\0${source}`).digest("hex")}.webp`);
	try {
		return await fs.readFile(cacheFile);
	} catch {
		// Cache miss. Convert the source below.
	}

	try {
		const image = await schedule(() => convert(source));
		converted.set(source, image);

		try {
			await fs.mkdir(CACHE_DIR, { recursive: true });
			await fs.writeFile(cacheFile, image);
		} catch {
			// A cache write failure shouldn't fail the build.
		}

		return image;
	} catch (error) {
		console.warn(`OG image conversion failed for ${source}: ${error.message}`);
		return fallback(micro);
	}
}
