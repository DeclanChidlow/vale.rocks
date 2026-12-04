import { ACCENTS, BRAND_TOP, COLOURS, CONTENT_WIDTH, LABEL_TOP, MARGIN, TITLE_MAX_HEIGHT, TITLE_SIZES, brandLayer, compose, contentTop, fitText, labelLayer } from "./shared.js";

const ACCENT = ACCENTS.blue;
const DATE_ONLY_SIZES = [88, 82, 76, 70, 64];
const CHUNK_GAP = 48;

function fullDate(dateString) {
	return new Date(dateString).toLocaleDateString("en-AU", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
}

async function contentLayers(date, title) {
	if (!title) {
		const dateImage = await fitText(date, {
			colour: COLOURS.brightWhite,
			sizes: DATE_ONLY_SIZES,
			width: CONTENT_WIDTH,
			maxHeight: 140,
		});
		return { dateImage };
	}

	let last;
	for (const size of TITLE_SIZES) {
		const [dateImage, titleImage] = await Promise.all([
			fitText(date, {
				colour: COLOURS.brightWhite,
				sizes: [size],
				width: CONTENT_WIDTH,
				maxHeight: TITLE_MAX_HEIGHT,
			}),
			fitText(title, {
				colour: COLOURS.brightWhite,
				sizes: [size],
				width: CONTENT_WIDTH,
				maxHeight: TITLE_MAX_HEIGHT,
			}),
		]);
		last = { dateImage, titleImage };
		if (titleImage.height <= TITLE_MAX_HEIGHT) break;
	}
	return last;
}

export default async function microCard(micro) {
	const [titleValue, pubTime] = await Promise.all([micro.title, micro.pub_time]);
	const title = String(titleValue ?? "").trim();
	const date = fullDate(pubTime);

	const [label, content, brand] = await Promise.all([labelLayer(ACCENT.accent, "MICRO"), contentLayers(date, title), brandLayer()]);

	const { dateImage, titleImage } = content;
	const blockHeight = dateImage.height + (titleImage ? titleImage.height + CHUNK_GAP : 0);
	const blockTop = contentTop(blockHeight);

	const layers = [
		{ input: label, top: LABEL_TOP, left: MARGIN },
		{ input: dateImage.image, top: blockTop, left: MARGIN },
		{ input: brand, top: BRAND_TOP, left: MARGIN },
	];

	if (titleImage) {
		layers.push({
			input: titleImage.image,
			top: blockTop + dateImage.height + CHUNK_GAP,
			left: MARGIN,
		});
	}

	return compose(layers, ACCENT);
}
