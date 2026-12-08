import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../assets/portfolio/", import.meta.url));

export function backgroundPath(name) {
	if (!name) return undefined;
	const file = path.join(ROOT, String(name), "og.avif");
	return fs.existsSync(file) ? file : undefined;
}

export default function portfolioImage(name) {
	return name ? `/assets/og/portfolio/${name}.webp` : undefined;
}
