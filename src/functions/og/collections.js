import { collectionCard } from "./collection.js";
import { ACCENTS } from "./shared.js";

const COLLECTIONS = {
	links: {
		unit: "links",
		accent: ACCENTS.cyan,
		cards: [
			{ file: "index.png", meta: "index", section: false, count: (data) => data.blogs.items.length + data.tools.length + data.podcasts.items.length + data.video.items.length + data.misc.length },
			{ file: "blogs.png", meta: "blogs", count: (data) => data.blogs.items.length },
			{ file: "tools-and-resources.png", meta: "tools", count: (data) => data.tools.length },
			{ file: "podcasts.png", meta: "podcasts", count: (data) => data.podcasts.items.length },
			{ file: "video-channels.png", meta: "video", count: (data) => data.video.items.length },
			{ file: "miscellaneous.png", meta: "miscellaneous", count: (data) => data.misc.length },
		],
	},
	library: {
		unit: "items",
		accent: ACCENTS.amber,
		cards: [
			{ file: "index.png", meta: "index", section: false, count: (data) => data.books.length + data.films.length + data.series.length + data.albums.length + data.games.length },
			{ file: "books.png", meta: "books", count: (data) => data.books.length },
			{ file: "films.png", meta: "films", count: (data) => data.films.length },
			{ file: "series.png", meta: "series", count: (data) => data.series.length },
			{ file: "music.png", meta: "music", count: (data) => data.albums.length },
			{ file: "games.png", meta: "games", count: (data) => data.games.length },
		],
	},
};

function makeCards({ unit, accent, cards }, meta, data, kind) {
	return Object.fromEntries(
		cards.map(({ file, meta: key, section = true, count }) => {
			const page = meta[key];
			return [
				file,
				collectionCard({
					title: page.title,
					description: page.og_description,
					section: section ? page.title.replace(/\s+links$/i, "").toUpperCase() : undefined,
					count: count(data),
					kind,
					unit,
					accent,
				}),
			];
		}),
	);
}

export default function collections(sources) {
	return Object.fromEntries(Object.entries(sources).map(([name, { meta, data }]) => [name, makeCards(COLLECTIONS[name], meta, data, name.toUpperCase())]));
}
