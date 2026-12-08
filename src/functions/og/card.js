import prettyDate from "../pretty-date.js";
import { ACCENTS, COLOURS, composeCard, escapePango, fitDescription, fitHeading, labelLayer, renderRightText, stackLayers } from "./shared.js";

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
	return fitHeading(title);
}

async function descriptionLayer(description) {
	if (!description) return undefined;

	return fitDescription(description, { width: 1000 });
}

export default async function ogCard(post) {
	const section = post.section ? post.section.toUpperCase() : "";
	const [label, title, description, dates] = await Promise.all([
		labelLayer(ACCENT.accent, "POST", section),
		titleLayer(post.title),
		descriptionLayer(post.og_description || post.description),
		datesLayer(post.pub_time, post.mod_time),
	]);

	const content = stackLayers([{ layer: title }, ...(description ? [{ layer: description, gap: 22 }] : [])]);

	return composeCard({ accent: ACCENT, label, content, accessory: dates });
}
