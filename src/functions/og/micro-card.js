import { ACCENTS, COLOURS, CONTENT_WIDTH, composeCard, escapePango, fitHeading, labelLayer, renderText, stackLayers } from "./shared.js";

const ACCENT = ACCENTS.blue;
const DATE_ONLY_SIZES = [88, 82, 76, 70, 64];
const DATE_SCALE = 0.58;
const TIME_SCALE = 0.6;
const TITLE_GAP = 28;
const TIME_GAP = 14;

function fullDate(dateString) {
	return new Date(dateString).toLocaleDateString("en-AU", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
}

function fullTime(dateString) {
	return new Date(dateString).toLocaleTimeString("en-AU", {
		hour: "numeric",
		minute: "2-digit",
		hour12: false,
		timeZone: "UTC",
	});
}

function timeLayer(time, dateSize) {
	const timeSize = Math.max(20, Math.round(dateSize * TIME_SCALE));
	return renderText(`<span foreground="${COLOURS.muted}">${escapePango(time)} UTC</span>`, `Work Sans ${timeSize}`, CONTENT_WIDTH);
}

function metaLayer(date, time, size) {
	const markup = `<span foreground="${COLOURS.muted}">${escapePango(date)}\u2002${escapePango(time)} UTC</span>`;
	return renderText(markup, `Work Sans Bold ${size}`, CONTENT_WIDTH);
}

async function contentLayers(date, time, title) {
	if (!title) {
		const dateImage = await fitHeading(date, { sizes: DATE_ONLY_SIZES, maxHeight: 140 });
		const timeImage = await timeLayer(time, dateImage.size);
		return stackLayers([{ layer: dateImage }, { layer: timeImage, gap: TIME_GAP }]);
	}

	const titleImage = await fitHeading(title);
	const metaSize = Math.max(22, Math.round(titleImage.size * DATE_SCALE));
	const metaImage = await metaLayer(date, time, metaSize);

	return stackLayers([{ layer: titleImage }, { layer: metaImage, gap: TITLE_GAP }]);
}

export default async function microCard(micro) {
	const [titleValue, pubTime] = await Promise.all([micro.title, micro.pub_time]);
	const title = String(titleValue ?? "").trim();
	const date = fullDate(pubTime);
	const time = fullTime(pubTime);

	const [label, content] = await Promise.all([labelLayer(ACCENT.accent, "MICRO"), contentLayers(date, time, title)]);

	return composeCard({ accent: ACCENT, label, content });
}
