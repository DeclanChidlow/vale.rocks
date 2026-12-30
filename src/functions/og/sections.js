import { collectionCard } from "./collection.js";
import { ACCENTS } from "./shared.js";

const SECTIONS = {
	posts: {
		unit: "posts",
		accent: ACCENTS.magenta,
	},
	pulse: {
		unit: "pulses",
		accent: ACCENTS.red,
		plain: true,
	},
	micros: {
		unit: "micros",
		accent: ACCENTS.blue,
	},
	photography: {
		unit: "photos",
		accent: ACCENTS.green,
	},
	videos: {
		unit: "videos",
		accent: ACCENTS.red,
	},
	firehose: {
		unit: "items",
		accent: ACCENTS.grey,
	},
	now: {
		accent: ACCENTS.grey,
	},
	elsewhere: {
		unit: "items",
		accent: ACCENTS.grey,
	},
	demos: {
		unit: "demos",
		accent: ACCENTS.grey,
	},
	portfolio: {
		unit: "projects",
		accent: ACCENTS.amber,
	},
};

export default async function sections(sources) {
	const cards = await Promise.all(
		Object.entries(sources).map(async ([name, { page, count }]) => {
			if (!page) return undefined;
			const [meta, total] = await Promise.all([page, count]);
			const [title, description] = await Promise.all([meta.title, meta.og_description || meta.description]);
			const { unit, accent, plain } = SECTIONS[name];

			return [
				`${name}.png`,
				await collectionCard({
					title,
					description,
					count: total,
					kind: title.toUpperCase(),
					unit,
					accent,
					plain,
				}),
			];
		}),
	);

	return Object.fromEntries(cards.filter(Boolean));
}
