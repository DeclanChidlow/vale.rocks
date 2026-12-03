import { toPlainValue } from "@weborigami/async-tree";
import hours from "./hours.js";

export default async (maps, stats) => {
	const mapList = await toPlainValue(maps);
	const data = await toPlainValue(stats);

	return mapList
		.map((map) => {
			const total = data[`${map.file}.accum.iPlayTime`]?.value ?? 0;
			const legacy = map.legacy_tracking ?? 0;
			const playTime = hours(Math.max(0, total - legacy));
			const oldPlayTime = map.legacy_tracking == null ? "" : ` (${hours(legacy)} pre-fix)`;
			const notes = map.notes ? `<p>${map.notes}</p>` : "";
			return `- <span title="${map.file}">${map.name}</span>: ${playTime}${oldPlayTime}${notes}`;
		})
		.join("\n");
};
