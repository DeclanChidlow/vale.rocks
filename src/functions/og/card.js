import prettyDate from "../pretty-date.js";
import {
	ACCENTS,
	BRAND_TOP,
	COLOURS,
	CONTENT_WIDTH,
	LABEL_TOP,
	MARGIN,
	TITLE_MAX_HEIGHT,
	TITLE_SIZES,
	WIDTH,
	brandAlignedTop,
	brandLayer,
	compose,
	contentTop,
	escapePango,
	fitText,
	labelLayer,
	renderRightText,
} from "./shared.js";

const ACCENT = ACCENTS.magenta;

function dateLabel(label, date) {
	const labelMarkup = `<span foreground="${COLOURS.muted}" font_desc="Work Sans Bold 25">${label}</span>`;
	const dateMarkup = `<span foreground="${COLOURS.muted}">${escapePango(date.toUpperCase())}</span>`;
	return `${labelMarkup} ${dateMarkup}`;
}

async function datesLayer(pubTime, modTime) {
	const parts = [dateLabel("PUBLISHED", prettyDate(pubTime))];
	if (modTime) {
		parts.push("\u2003");
		parts.push(dateLabel("MODIFIED", prettyDate(modTime)));
	}

	return renderRightText(parts.join(""), "Work Sans 25", 800);
}

async function titleLayer(title) {
	return fitText(title, {
		colour: COLOURS.brightWhite,
		sizes: TITLE_SIZES,
		width: CONTENT_WIDTH,
		maxHeight: TITLE_MAX_HEIGHT,
	});
}

async function descriptionLayer(description) {
	if (!description) return undefined;

	return fitText(description, {
		colour: COLOURS.muted,
		weight: "",
		sizes: [30, 27, 24],
		width: 1000,
		maxHeight: 70,
	});
}

export default async function ogCard(post) {
	const section = post.section ? post.section.toUpperCase() : "";
	const [label, title, description, brand, dates] = await Promise.all([
		labelLayer(ACCENT.accent, "POST", section),
		titleLayer(post.title),
		descriptionLayer(post.og_description || post.description),
		brandLayer(),
		datesLayer(post.pub_time, post.mod_time),
	]);

	const blockHeight = title.height + (description ? description.height + 22 : 0);
	const blockTop = contentTop(blockHeight);
	const datesTop = await brandAlignedTop(dates.image);

	const layers = [
		{ input: label, top: LABEL_TOP, left: MARGIN },
		{ input: title.image, top: blockTop, left: MARGIN },
		{ input: brand, top: BRAND_TOP, left: MARGIN },
		{ input: dates.image, top: datesTop, left: WIDTH - MARGIN - dates.width },
	];

	if (description) {
		layers.push({
			input: description.image,
			top: blockTop + title.height + 22,
			left: MARGIN,
		});
	}

	return compose(layers, ACCENT);
}
