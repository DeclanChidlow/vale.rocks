(() => {
	const CENTER_X = 150;
	const GROUND_Y = 345;
	const GIRAFFE_FRAME_TOP_Y = 115;
	const DEFAULT_SEAT_Y = 86;

	const wheelRadii = {
		16: 58,
		20: 70,
		24: 80,
		26: 88,
		29: 98,
		36: 115,
	};

	const seatHeights = {
		20: 86,
		24: 76,
		26: 68,
		29: 48,
	};

	const shadowStyles = `
		<style>:host { display: block; }</style>
		<link rel="stylesheet" href="/assets/styles/base/reset.css">
		<link rel="stylesheet" href="/assets/styles/base/body.css">
		<link rel="stylesheet" href="/assets/styles/components/input.css">
		<link rel="stylesheet" href="/assets/posts/unicycle-guide/unicycle-guide.css">
	`;

	const types = [
		{
			id: "freestyle",
			name: "Freestyle",
			wheel: 20,
			tyre: 6,
			crank: 28,
			frame: "squared",
			neckLength: 30,
			description: "Side view of a freestyle unicycle: a small wheel with a slim tyre and a flat-crowned frame.",
		},
		{
			id: "trials",
			name: "Trials",
			wheel: 20,
			tyre: 14,
			crank: 42,
			neckLength: 30,
			knobby: true,
			description: "Side view of a trials unicycle: a small wheel with a wide knobbly tyre and long cranks.",
		},
		{
			id: "mountain",
			name: "Mountain",
			wheel: 26,
			tyre: 13,
			crank: 38,
			knobby: true,
			handlebars: true,
			brake: true,
			description: "Side view of a mountain unicycle: a medium-sized wheel with a knobbly tyre, disc brake, and handlebars.",
		},
		{
			id: "touring",
			name: "Touring / Commuter",
			wheel: 29,
			tyre: 6,
			crank: 26,
			handlebars: true,
			handlebarX: 225,
			brake: true,
			description: "Side view of a touring/commuter unicycle: a large wheel with a slim tyre, a disc brake, and handlebars.",
		},
		{
			id: "giraffe",
			name: "Giraffe",
			wheel: 20,
			tyre: 6,
			crank: 30,
			frame: "giraffe",
			chain: true,
			description: "Side view of a giraffe unicycle: a tall frame with a chain linking the cranks down to the wheel, topped by a saddle.",
		},
		{
			id: "impossible-wheel",
			name: "Impossible Wheel",
			label: "Impossible wheel",
			wheel: 24,
			tyre: 7,
			layout: "impossible",
			description: "Side view of an impossible wheel: a single wheel with a foot plate mounted below the axle, and no frame or saddle.",
		},
		{
			id: "ultimate-wheel",
			name: "Ultimate Wheel",
			label: "Ultimate wheel",
			wheel: 20,
			tyre: 9,
			crank: 34,
			layout: "hub-cranks",
			description: "Side view of an ultimate wheel: a spoked wheel with cranks and pedals attached directly to the hub, and no frame or saddle.",
		},
		{
			id: "electric",
			name: "Electric",
			wheel: 16,
			tyre: 12,
			layout: "electric",
			description: "Side view of an electric unicycle: a wheel mostly enclosed in a shell, with a foot plate across the bottom and no saddle.",
		},
		{
			id: "freemount",
			name: "Free Mount",
			label: "Free mount pedal position",
			wheel: 20,
			tyre: 6,
			crank: 34,
			crankAngle: -15,
			layout: "hub-cranks",
			description: "Side view of a unicycle wheel with the cranks just past level and the pedals flat, ready for a free mount.",
		},
	];

	const typesById = new Map(types.map((type) => [type.id, type]));
	const round = (value) => value.toFixed(1);

	const renderSpokes = (centerY, rimRadius) =>
		Array.from({ length: 10 }, (_, index) => {
			const angle = (index / 10) * Math.PI * 2;
			const x1 = CENTER_X + Math.cos(angle) * 10;
			const y1 = centerY + Math.sin(angle) * 10;
			const x2 = CENTER_X + Math.cos(angle) * (rimRadius - 2);
			const y2 = centerY + Math.sin(angle) * (rimRadius - 2);
			return `<line x1="${round(x1)}" y1="${round(y1)}" x2="${round(x2)}" y2="${round(y2)}" />`;
		}).join("");

	const renderCranks = (type, layout, crankCenterY) => {
		if (layout !== "standard" && layout !== "hub-cranks") return "";

		const crankLength = type.crank ?? 0;
		const crankAngle = ((type.crankAngle ?? 0) * Math.PI) / 180;
		const crankEnds = [
			{
				x: CENTER_X + Math.cos(crankAngle) * crankLength,
				y: crankCenterY + Math.sin(crankAngle) * crankLength,
			},
			{
				x: CENTER_X - Math.cos(crankAngle) * crankLength,
				y: crankCenterY - Math.sin(crankAngle) * crankLength,
			},
		];

		return crankEnds
			.map(
				(end) => `
					<line class="crank" x1="${CENTER_X}" y1="${crankCenterY}" x2="${round(end.x)}" y2="${round(end.y)}" stroke-width="5" />
					<rect class="pedal" x="${round(end.x - 10)}" y="${round(end.y - 5)}" width="20" height="10" rx="2" />
				`,
			)
			.join("");
	};

	const renderType = (type) => {
		const layout = type.layout ?? "standard";
		const hasFrame = layout === "standard";
		const isGiraffe = hasFrame && type.frame === "giraffe";
		const isImpossibleWheel = layout === "impossible";
		const isElectric = layout === "electric";

		const radius = wheelRadii[type.wheel];
		const centerY = GROUND_Y - radius;
		const rimRadius = radius - type.tyre / 2 - 1.5;
		const crownY = centerY - radius - 22;
		const crankCenterY = isGiraffe ? (crownY + GIRAFFE_FRAME_TOP_Y) / 2 : centerY;
		const seatY = isGiraffe ? 42 : (seatHeights[type.wheel] ?? DEFAULT_SEAT_Y);
		const neckTopY = isGiraffe ? GIRAFFE_FRAME_TOP_Y : crownY - (type.neckLength ?? 14);

		const strokePad = 2;
		const wheelHalfWidth = radius + type.tyre / 2;
		const contentLeft = isElectric ? 84 : CENTER_X - wheelHalfWidth;
		const contentRight = isElectric ? 216 : CENTER_X + wheelHalfWidth;
		const contentTop = isElectric ? 205 : hasFrame ? seatY - 12 : centerY - radius - type.tyre / 2;
		const contentBottom = GROUND_Y + type.tyre / 2;
		const viewBox = [contentLeft - strokePad, contentTop - strokePad, contentRight - contentLeft + strokePad * 2, contentBottom - contentTop + strokePad * 2].map(round).join(" ");

		const titleId = `type-${type.id}-title`;
		const descId = `type-${type.id}-desc`;
		const hubRadius = isImpossibleWheel ? 14 : 10;
		const title = type.label ?? `${type.name} unicycle`;
		const description = type.description;

		const spokes = renderSpokes(centerY, rimRadius);

		const frameTop = hasFrame
			? `
				<path class="frame" d="M ${CENTER_X - 4} ${crownY} L ${CENTER_X + 4} ${crownY} M ${CENTER_X} ${crownY} L ${CENTER_X} ${neckTopY}" stroke-width="6" />
			`
			: "";

		const frameBack = hasFrame
			? `
				<path class="frame frame-back" d="M ${CENTER_X + 4} ${crownY} L ${CENTER_X} ${centerY}" stroke-width="6" />
			`
			: "";

		const frameFront = hasFrame
			? `
				<path class="frame" d="M ${CENTER_X - 4} ${crownY} L ${CENTER_X} ${centerY}" stroke-width="6" />
			`
			: "";

		const seatpost = hasFrame
			? `
				<line class="seatpost" x1="${CENTER_X}" y1="${neckTopY}" x2="${CENTER_X}" y2="${seatY + 12}" stroke-width="4" />
			`
			: "";

		const saddle = hasFrame
			? `
				<path class="saddle" d="M 108 ${seatY - 6} Q 108 ${seatY - 12} 118 ${seatY - 12} L 140 ${seatY - 12} Q ${CENTER_X} ${seatY - 8} 160 ${seatY - 12} L 182 ${seatY - 12} Q 192 ${seatY - 12} 192 ${seatY - 6} L 192 ${seatY + 6} Q 192 ${seatY + 12} 182 ${seatY + 12} L 118 ${seatY + 12} Q 108 ${seatY + 12} 108 ${seatY + 6} Z" />
			`
			: "";

		const cranks = renderCranks(type, layout, crankCenterY);

		const impossiblePedal = isImpossibleWheel
			? `
				<line class="axle" x1="${CENTER_X}" y1="${centerY}" x2="${CENTER_X}" y2="${centerY + 19}" stroke-width="6" />
				<rect class="pedal" x="130" y="${centerY + 17}" width="40" height="12" rx="3" />
			`
			: "";

		const shell = isElectric
			? `
				<path class="shell" d="M 84 304 L 84 287 A 66 66 0 0 1 216 287 L 216 304 C 216 320 208 330 196 330 L 104 330 C 92 330 84 320 84 304 Z" stroke-width="3" />
			`
			: "";

		const footplate = isElectric
			? `
				<rect class="pedal" x="108" y="312" width="84" height="14" rx="3" />
			`
			: "";

		const brake = type.brake
			? `
				<circle class="brake" cx="${CENTER_X}" cy="${centerY}" r="26" stroke-width="2" />
			`
			: "";

		const handlebarX = type.handlebarX ?? 205;
		const handlebarControlX = (180 + handlebarX) / 2;
		const handlebars = type.handlebars
			? `
				<path class="handlebar" d="M 180 ${seatY + 18} Q ${handlebarControlX} ${seatY + 22} ${handlebarX} ${seatY + 12}" stroke-width="4" />
				<line class="handlebar" x1="${handlebarX}" y1="${seatY + 12}" x2="${handlebarX + 10}" y2="${seatY + 8}" stroke-width="4" />
				<rect class="handlebar-bracket" x="175" y="${seatY + 11}" width="10" height="10" rx="2" />
			`
			: "";

		const chain = type.chain
			? `
				<line class="chain" x1="134" y1="${crankCenterY}" x2="137" y2="${centerY}" stroke-width="3" />
				<line class="chain" x1="166" y1="${crankCenterY}" x2="163" y2="${centerY}" stroke-width="3" />
				<circle class="chain" cx="${CENTER_X}" cy="${centerY}" r="13" stroke-width="3" />
				<circle class="chain" cx="${CENTER_X}" cy="${crankCenterY}" r="16" stroke-width="3" />
			`
			: "";

		return `
			<svg class="unicycle-art type-svg" viewBox="${viewBox}" role="img" aria-labelledby="${titleId} ${descId}">
				<title id="${titleId}">${title}</title>
				<desc id="${descId}">${description}</desc>
				${frameTop}
				${frameBack}
				${brake}
				<circle class="tyre" cx="${CENTER_X}" cy="${centerY}" r="${radius}" stroke-width="${type.tyre}" />
				${type.knobby ? `<circle class="knobby" cx="${CENTER_X}" cy="${centerY}" r="${radius}" stroke-width="${type.tyre + 5}" stroke-dasharray="10 5" />` : ""}
				<circle class="rim" cx="${CENTER_X}" cy="${centerY}" r="${rimRadius}" stroke-width="3" />
				<g class="spokes" stroke-width="1.2">${spokes}</g>
				${chain}
				<circle class="hub" cx="${CENTER_X}" cy="${centerY}" r="${hubRadius}" />
				${seatpost}
				${hasFrame ? `<rect class="clamp" x="${CENTER_X - 4}" y="${neckTopY - 3}" width="8" height="6" rx="1" />` : ""}
				${saddle}
				${cranks}
				${impossiblePedal}
				${frameFront}
				<circle class="hub" cx="${CENTER_X}" cy="${centerY}" r="8" />
				${shell}
				${footplate}
				${handlebars}
			</svg>
		`;
	};

	const templates = new Map();

	const getTemplate = (type) => {
		let template = templates.get(type.id);
		if (!template) {
			template = document.createElement("template");
			template.innerHTML = `${shadowStyles}${renderType(type)}`;
			templates.set(type.id, template);
		}
		return template;
	};

	class TypeDiagram extends HTMLElement {
		static observedAttributes = ["type"];

		connectedCallback() {
			if (this.shadowRoot) return;

			this.attachShadow({ mode: "open" });
			this.shadowRoot.append(getTemplate(typesById.get(this.getAttribute("type"))).content.cloneNode(true));
		}

		attributeChangedCallback(name, oldValue, newValue) {
			if (oldValue === newValue || !this.shadowRoot) return;

			this.shadowRoot.replaceChildren(getTemplate(typesById.get(newValue)).content.cloneNode(true));
		}
	}

	if (!customElements.get("unicycle-type-diagram")) {
		customElements.define("unicycle-type-diagram", TypeDiagram);
	}
})();
