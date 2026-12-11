import path from "node:path";

const ORIGIN = "https://vale.rocks";
const EMBED_SAFE = new Set([".gif", ".jpeg", ".jpg", ".png", ".webp"]);

/**
 * Returns the embed image for a photography item.
 * Local images in formats without good emedding support get a WebP version generated.
 */
export default function photographyImage(imageValue, unsplashLink, fileName) {
	const image = String(imageValue ?? "");
	if (!image) return {};

	if (unsplashLink) {
		return {
			og_image: `${image}?w=1200&q=75&fm=webp&fit=smart-crop`,
			og_image_width: 1200,
		};
	}

	const url = new URL(image, ORIGIN);
	const extension = path.extname(url.pathname).toLowerCase();
	if (EMBED_SAFE.has(extension)) return { og_image: image };

	if (url.origin === ORIGIN && url.pathname.startsWith("/assets/")) {
		const name = path.basename(fileName, path.extname(fileName));
		return {
			og_image: `/assets/photography/${name}.webp`,
			og_image_source: url.pathname.slice("/assets/".length),
		};
	}

	// Remote non-conforming images are left as-is.
	return { og_image: image };
}
