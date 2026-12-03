import { toPlainValue } from "@weborigami/async-tree";
import { Origami } from "@weborigami/origami";
import mdHtml from "../../../functions/parse-markdown.js";

const CLASS_ORDER = ["Scout", "Soldier", "Pyro", "Demoman", "Heavy", "Engineer", "Medic", "Sniper", "Spy"];

const SLOT_ORDER = ["Primary", "Secondary", "Melee", "Watch", "Building"];

const SPRITE_COLUMNS = 16;

const escapeHtml = (text) =>
	String(text ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

const escapeAttr = (text) => escapeHtml(text);

const stockRank = (weapon) => (weapon.availability === "Stock" ? 0 : 1);

const icon = (sprite, extraClass = "") => {
	const x = Number(sprite) % SPRITE_COLUMNS;
	const y = Math.floor(Number(sprite) / SPRITE_COLUMNS);
	const className = extraClass ? `weapon-icon ${extraClass}` : "weapon-icon";
	return `<span class="${className}" style="--sprite-x:${x};--sprite-y:${y}" aria-hidden="true"></span>`;
};

const renderVariants = (variants) => {
	if (!variants || variants.length === 0) return "";
	const items = [...variants]
		.sort((a, b) => a.name.localeCompare(b.name))
		.map((variant) => `<li class="weapon-variant" title="${escapeAttr(variant.availability)}">${icon(variant.sprite, "small")}<span>${escapeHtml(variant.name)}</span></li>`)
		.join("\n");
	return `<details class="weapon-variants">
<summary>${variants.length} variant${variants.length === 1 ? "" : "s"}</summary>
<ul class="weapon-variant-list">
${items}
</ul>
</details>`;
};

const renderFullCard = async (weapon, placement, sharedMeleeVariants) => {
	const isStockMelee = placement.slot === "Melee" && weapon.availability === "Stock";
	const variants = [...(weapon.variants ?? []), ...(isStockMelee ? sharedMeleeVariants : [])];
	const reviewText = placement.review ?? weapon.review ?? "";
	const review = reviewText.trim() ? `<div class="weapon-review">${await mdHtml(reviewText)}</div>` : "";
	const cardId = `weapon-${Origami.slug(weapon.name)}-${Origami.slug(placement.class)}-${Origami.slug(placement.slot)}`;

	const chunks = [
		`<article class="weapon-card" id="${escapeAttr(cardId)}">`,
		`<div class="weapon-card-header">
${icon(weapon.sprite)}
<div>
<p class="weapon-name">${escapeHtml(weapon.name)}</p>
<p class="weapon-meta">${escapeHtml(weapon.availability)}</p>
</div>
</div>`,
		review,
		renderVariants(variants),
		`</article>`,
	];

	return chunks.filter(Boolean).join("\n");
};

export default async (data, classNameFilter) => {
	const model = await toPlainValue(data);
	const weapons = model?.weapons ?? [];
	const sharedMeleeVariants = model?.shared_melee_variants ?? [];

	if (weapons.length === 0) return "";

	const sections = [];
	const classNames = classNameFilter ? [classNameFilter] : CLASS_ORDER;

	for (const className of classNames) {
		const classPlacements = weapons.flatMap((weapon) => weapon.classes.filter((placement) => placement.class === className).map((placement) => ({ weapon, placement })));
		if (classPlacements.length === 0) continue;

		for (const slot of SLOT_ORDER) {
			const slotPlacements = classPlacements.filter(({ placement }) => placement.slot === slot).sort((a, b) => stockRank(a.weapon) - stockRank(b.weapon) || a.weapon.name.localeCompare(b.weapon.name));
			if (slotPlacements.length === 0) continue;

			sections.push(`<h5 id="weapon-reviews-${Origami.slug(className)}-${Origami.slug(slot)}">${escapeHtml(slot)}</h5>`);
			sections.push('<div class="weapon-grid">');

			for (const { weapon, placement } of slotPlacements) {
				sections.push(await renderFullCard(weapon, placement, sharedMeleeVariants));
			}

			sections.push("</div>");
		}
	}

	return `<div class="weapon-reviews">\n${sections.join("\n")}\n</div>\n`;
};
