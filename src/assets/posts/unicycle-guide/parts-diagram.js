(() => {
	const parts = [
		{
			id: "tyre",
			name: "Tyre",
			description: "The rubber that makes contact with the ground and provides traction.",
		},
		{
			id: "rim",
			name: "Rim",
			description: "The metal ring that the tyre and spokes attach to.",
		},
		{
			id: "spokes",
			name: "Spokes",
			description: "Thin rods under tension that connect the hub to the rim keeping the wheel true and distributing the load.",
		},
		{
			id: "hub",
			name: "Hub & bearings",
			description: "The axle housing centre of the wheel to which the spokes and cranks connect. The bearings are what the wheel spins on.",
		},
		{
			id: "frame",
			name: "Frame",
			description: "The fork and body that connect the hub to the seatpost by means of the bearing housing.",
		},
		{
			id: "seatpost",
			name: "Seatpost & Clamp",
			description: "A tube that slides into the frame. It holds the saddle at the desired height with a clamp.",
		},
		{
			id: "saddle",
			name: "Saddle",
			description: "The seat. Typically slightly curved to help the rider stay centred and secure.",
		},
		{
			id: "cranks",
			name: "Cranks",
			description: "The arms attached to the hub to which the pedals are connected.",
		},
		{
			id: "pedals",
			name: "Pedals",
			description: "The platforms at the ends of the cranks where the rider places their foot.",
		},
		{
			id: "handlebars",
			name: "Handlebars",
			description: "Optional. Mounted underneath the front of the saddle, they provide options for weight distribution and control.",
		},
	];

	const spokes = Array.from({ length: 12 }, (_, index) => {
		const angle = (index / 12) * Math.PI * 2;
		const x1 = 180 + Math.cos(angle) * 16;
		const y1 = 330 + Math.sin(angle) * 16;
		const x2 = 180 + Math.cos(angle) * 76.5;
		const y2 = 330 + Math.sin(angle) * 76.5;
		return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
	}).join("");

	const markup = `
		<div class="demo">
			<div class="parts-layout">
				<div class="parts-visual">
					<svg class="unicycle-art parts-svg" viewBox="79 129 202 302" role="img" aria-labelledby="parts-svg-title parts-svg-desc">
						<title id="parts-svg-title">Parts of a unicycle</title>
						<desc id="parts-svg-desc">Side view of a unicycle. Use the part buttons to highlight and read about each part.</desc>
						<g class="part" data-part="frame">
							<path class="frame" d="M 176 218 L 184 218" stroke-width="8" />
							<path class="frame frame-back" d="M 184 218 L 180 330" stroke-width="8" />
							<line class="frame" x1="180" y1="218" x2="180" y2="204" stroke-width="8" />
						</g>
						<g class="part" data-part="tyre">
							<circle class="tyre" cx="180" cy="330" r="90" stroke-width="18" />
						</g>
						<g class="part" data-part="rim">
							<circle class="rim" cx="180" cy="330" r="78.5" stroke-width="5" />
						</g>
						<g class="part" data-part="spokes">
							<g class="spokes" stroke-width="1.5">${spokes}</g>
						</g>
						<g class="part" data-part="hub">
							<circle class="hub" cx="180" cy="330" r="16" />
							<circle class="bearing" cx="180" cy="330" r="6" />
						</g>
						<g class="part" data-part="seatpost">
							<line class="seatpost" x1="180" y1="204" x2="180" y2="157" stroke-width="6" />
							<rect class="clamp" x="171" y="200" width="18" height="10" rx="2" />
						</g>
						<g class="part" data-part="saddle">
							<path class="saddle" d="M 136 137 Q 136 131 146 131 L 166 131 Q 180 135 194 131 L 214 131 Q 224 131 224 137 L 224 151 Q 224 157 214 157 L 146 157 Q 136 157 136 151 Z" />
						</g>
						<g class="part" data-part="cranks">
							<line class="crank" x1="180" y1="330" x2="223.3" y2="355" stroke-width="7" />
							<line class="crank" x1="180" y1="330" x2="136.7" y2="305" stroke-width="7" />
						</g>
						<g class="part" data-part="pedals">
							<rect class="pedal" x="209.3" y="349" width="28" height="12" rx="3" />
							<rect class="pedal" x="122.7" y="299" width="28" height="12" rx="3" />
						</g>
						<g class="part" data-part="frame">
							<path class="frame" d="M 176 218 L 180 330" stroke-width="8" />
						</g>
						<g class="part" data-part="hub">
							<circle class="hub" cx="180" cy="330" r="10" />
							<circle class="bearing" cx="180" cy="330" r="4" />
						</g>
						<g class="part" data-part="handlebars">
							<path class="handlebar" d="M 209 163 Q 232 168 248 145" stroke-width="5" />
							<line class="handlebar" x1="248" y1="145" x2="260" y2="140" stroke-width="5" />
							<rect class="handlebar-bracket" x="200" y="156" width="12" height="10" rx="2" />
						</g>
					</svg>
				</div>
				<div class="parts-panel">
					<fieldset class="parts-fieldset">
						<legend class="sr-only">Unicycle parts</legend>
						<div class="parts-list"></div>
					</fieldset>
					<div class="part-detail" aria-live="polite" aria-atomic="true">
						<h3 data-part-name></h3>
						<p data-part-description></p>
					</div>
				</div>
			</div>
		</div>
	`;

	const template = document.createElement("template");
	template.innerHTML = `
		<style>:host { display: block; }</style>
		<link rel="stylesheet" href="/assets/styles/base/reset.css">
		<link rel="stylesheet" href="/assets/styles/base/body.css">
		<link rel="stylesheet" href="/assets/styles/components/input.css">
		<link rel="stylesheet" href="/assets/posts/unicycle-guide/unicycle-guide.css">
		${markup}
	`;

	class PartsDiagram extends HTMLElement {
		constructor() {
			super();

			this.attachShadow({ mode: "open", delegatesFocus: true });
			this.shadowRoot.append(template.content.cloneNode(true));

			this.partGroups = [...this.shadowRoot.querySelectorAll(".part")];
			this.nameElement = this.shadowRoot.querySelector("[data-part-name]");
			this.descriptionElement = this.shadowRoot.querySelector("[data-part-description]");
			this.partsById = new Map(parts.map((part) => [part.id, part]));
			this.selected = "hub";

			const list = this.shadowRoot.querySelector(".parts-list");
			for (const part of parts) {
				const label = document.createElement("label");
				label.classList.add("part-option");

				const input = document.createElement("input");
				input.type = "radio";
				input.name = "unicycle-part";
				input.value = part.id;
				input.checked = part.id === this.selected;

				const name = document.createElement("span");
				name.textContent = part.name;

				input.addEventListener("change", () => {
					if (input.checked) this.select(part.id);
				});
				input.addEventListener("focus", () => this.highlight(part.id));
				input.addEventListener("blur", () => this.highlight(this.selected));
				label.addEventListener("pointerenter", () => this.highlight(part.id));
				label.addEventListener("pointerleave", () => this.highlight(this.selected));

				label.append(input, name);
				list.append(label);
			}

			this.select(this.selected);
		}

		select(id) {
			const part = this.partsById.get(id);
			if (!part) return;

			this.selected = id;
			this.nameElement.textContent = part.name;
			this.descriptionElement.textContent = part.description;
			this.highlight(id);
		}

		highlight(id) {
			for (const group of this.partGroups) {
				group.classList.toggle("is-active", group.dataset.part === id);
			}
		}
	}

	if (!customElements.get("unicycle-parts-diagram")) {
		customElements.define("unicycle-parts-diagram", PartsDiagram);
	}
})();
