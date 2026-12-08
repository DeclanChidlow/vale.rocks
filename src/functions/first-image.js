const IMG_TAG_RX = /<img\b[^>]*>/gi;
const SRC_RX = /(?:^|\s)src\s*=\s*["']([^"']+)["']/i;
const SRCSET_RX = /(?:^|\s)srcset\s*=\s*["']([^"']+)["']/i;
const ALT_RX = /(?:^|\s)alt\s*=\s*["']([^"']*)["']/i;
const WIDTH_RX = /(?:^|\s)width\s*=\s*["']([^"']+)["']/i;
const HEIGHT_RX = /(?:^|\s)height\s*=\s*["']([^"']+)["']/i;
const SUPPORTED_IMAGE_RX = /\.(?:jpe?g|png|gif|webp)(?:[?#].*)?$/i;
const SVG_RX = /\.svgz?(?:[?#].*)?$/i;

const ENTITIES = {
	amp: "&",
	apos: "'",
	gt: ">",
	lt: "<",
	nbsp: "\u00a0",
	quot: '"',
};

function decodeEntities(value) {
	return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
		if (entity[0] === "#") {
			const hex = entity[1]?.toLowerCase() === "x";
			const code = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
			return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : match;
		}
		return ENTITIES[entity.toLowerCase()] ?? match;
	});
}

function resolveUrl(value) {
	const path = decodeEntities(value.trim());
	if (!path || path.startsWith("#") || /^(?:data|blob|mailto|tel):/i.test(path)) return undefined;
	try {
		const url = new URL(path, "https://vale.rocks/micros/");
		return /^https?:$/.test(url.protocol) ? url.href : undefined;
	} catch {
		return undefined;
	}
}

function numericAttribute(tag, regex) {
	const value = regex.exec(tag)?.[1];
	return value && /^\d+(?:\.\d+)?$/.test(value) ? Number(value) : undefined;
}

function isTiny(tag) {
	const width = numericAttribute(tag, WIDTH_RX);
	const height = numericAttribute(tag, HEIGHT_RX);
	return width !== undefined && height !== undefined && Math.max(width, height) <= 100;
}

function parseSrcset(value) {
	return value
		.split(",")
		.map((part) => {
			const [url, ...descriptor] = part.trim().split(/\s+/);
			return { url, descriptor: descriptor.join(" ") };
		})
		.filter(({ url }) => url);
}

function score(descriptor) {
	const width = /^(\d+)w$/i.exec(descriptor);
	if (width) return Number(width[1]);

	const density = /^(\d+(?:\.\d+)?)x$/i.exec(descriptor);
	if (density) return Number(density[1]) * 1000;

	return 1;
}

function candidates(tag) {
	const found = [];
	const srcset = SRCSET_RX.exec(tag)?.[1];

	if (srcset) {
		for (const { url, descriptor } of parseSrcset(decodeEntities(srcset))) {
			const resolved = resolveUrl(url);
			if (resolved && !SVG_RX.test(resolved)) found.push({ url: resolved, score: score(descriptor) });
		}
	}

	const src = SRC_RX.exec(tag)?.[1];
	if (src) {
		const resolved = resolveUrl(src);
		if (resolved && !SVG_RX.test(resolved)) found.push({ url: resolved, score: 0 });
	}

	return found.sort((a, b) => b.score - a.score);
}

function altText(tag) {
	const alt = ALT_RX.exec(tag)?.[1];
	return alt === undefined ? undefined : decodeEntities(alt);
}

export default (html) => {
	let convertible;

	for (const [tag] of String(html ?? "").matchAll(IMG_TAG_RX)) {
		if (isTiny(tag)) continue;

		const alt = altText(tag);
		const options = candidates(tag);

		for (const option of options) {
			if (SUPPORTED_IMAGE_RX.test(option.url)) {
				return { image: option.url, ...(alt !== undefined ? { alt_text: alt } : {}) };
			}
		}

		if (!convertible && options.length) {
			convertible = { image_source: options[0].url, ...(alt !== undefined ? { alt_text: alt } : {}) };
		}
	}

	return convertible ?? {};
};
