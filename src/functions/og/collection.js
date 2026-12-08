import { ACCENTS, COLOURS, composeCard, countLayer, fitDescription, fitHeading, labelLayer, stackLayers } from "./shared.js";

const DESCRIPTION_GAP = 18;

function labelColour(accent) {
	return accent === ACCENTS.grey ? COLOURS.muted : accent.accent;
}

async function collectionHeader({ kind, section, title, description, accent }) {
	const [label, titleImage, descriptionImage] = await Promise.all([
		labelLayer(labelColour(accent), kind, section),
		fitHeading(title, { sizes: [84, 76, 68, 60], width: 720, maxHeight: 100 }),
		description ? fitDescription(description, { sizes: [28, 26, 24], width: 720, maxHeight: 64 }) : undefined,
	]);

	const content = stackLayers([{ layer: titleImage }, ...(descriptionImage ? [{ layer: descriptionImage, gap: DESCRIPTION_GAP }] : [])]);

	return { label, content };
}

export async function collectionCard({ kind, unit, title, description, section, count, accent }) {
	const [{ label, content }, countLine] = await Promise.all([
		collectionHeader({ kind, section, title, description, accent }),
		Promise.resolve(count).then((total) => (total != null ? countLayer(total, unit) : undefined)),
	]);

	return composeCard({ accent, label, content, accessory: countLine });
}
