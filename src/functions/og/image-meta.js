import escapeHtml from "../escape-html.js";

const TYPES = {
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	png: "image/png",
	gif: "image/gif",
	webp: "image/webp",
};

function imageType(url) {
	const path = url.split(/[?#]/)[0];
	const extension = path.split(".").pop()?.toLowerCase();
	return TYPES[extension] ?? (/[?&]fm=webp(?:&|$)/i.test(url) ? "image/webp" : undefined);
}

export default async function imageMeta(page) {
	const image = String((await page.image) ?? "");
	if (!image) return "";

	const absolute = image.startsWith("//") ? `https:${image}` : image.startsWith("/") ? `https://vale.rocks${image}` : image;
	const generated = absolute.startsWith("https://vale.rocks/assets/og/");
	const alt = await page.alt_text;
	const type = (await page.image_type) ?? imageType(absolute);
	const width = (await page.image_width) ?? (generated ? 1200 : undefined);
	const height = (await page.image_height) ?? (generated ? 630 : undefined);

	return [
		`<meta property="og:image" content="${escapeHtml(absolute)}">`,
		alt ? `<meta property="og:image:alt" content="${escapeHtml(alt)}">` : "",
		type ? `<meta property="og:image:type" content="${escapeHtml(type)}">` : "",
		width ? `<meta property="og:image:width" content="${width}">` : "",
		height ? `<meta property="og:image:height" content="${height}">` : "",
	]
		.filter(Boolean)
		.join("\n\t\t\t\t");
}
