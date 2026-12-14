(() => {
	const centerX = 390;
	const groundY = 440;
	const wheelRadius = 55;
	const centerY = groundY - wheelRadius;
	const rimRadius = wheelRadius - 5;
	const crownY = centerY - wheelRadius - 18;
	const neckTopY = crownY - 20;
	const saddleBottomY = 262;
	const hipY = 236;
	const torsoLength = 100;
	const headOffset = 126;
	const headRadius = 18;
	const crankLength = 30;

	const rotatePoint = (x, y, angle) => {
		const radians = (angle * Math.PI) / 180;
		const dx = x - centerX;
		const dy = y - groundY;
		return {
			x: centerX + dx * Math.cos(radians) - dy * Math.sin(radians),
			y: groundY + dx * Math.sin(radians) + dy * Math.cos(radians),
		};
	};

	const spokes = Array.from({ length: 10 }, (_, index) => {
		const angle = (index / 10) * Math.PI * 2;
		const x1 = centerX + Math.cos(angle) * 8;
		const y1 = centerY + Math.sin(angle) * 8;
		const x2 = centerX + Math.cos(angle) * (rimRadius - 2);
		const y2 = centerY + Math.sin(angle) * (rimRadius - 2);
		return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
	}).join("");

	const wheel = `
		<circle class="tyre" cx="${centerX}" cy="${centerY}" r="${wheelRadius}" stroke-width="9" />
		<circle class="rim" cx="${centerX}" cy="${centerY}" r="${rimRadius}" stroke-width="3" />
		<g class="spokes" stroke-width="1.2">${spokes}</g>
		<circle class="hub" cx="${centerX}" cy="${centerY}" r="9" />
	`;

	const frame = `
		<path class="frame frame-back" d="M ${centerX + 4} ${crownY} L ${centerX} ${centerY}" stroke-width="6" />
		<path class="frame" d="M ${centerX - 4} ${crownY} L ${centerX} ${centerY}" stroke-width="6" />
		<path class="frame" d="M ${centerX - 4} ${crownY} L ${centerX + 4} ${crownY} M ${centerX} ${crownY} L ${centerX} ${neckTopY}" stroke-width="6" />
	`;

	const seat = `
		<line class="seatpost" x1="${centerX}" y1="${neckTopY}" x2="${centerX}" y2="${saddleBottomY}" stroke-width="5" />
		<rect class="clamp" x="${centerX - 4}" y="${neckTopY - 2}" width="8" height="6" rx="1" />
		<path class="saddle" d="M 360 246 Q 360 240 368 240 L 384 240 Q 390 244 396 240 L 412 240 Q 420 240 420 246 L 420 256 Q 420 262 412 262 L 368 262 Q 360 262 360 256 Z" />
	`;

	const railing = `
		<line class="rail" x1="0" y1="190" x2="640" y2="190" />
		${[60, 180, 300, 460, 580].map((x) => `<line class="rail" x1="${x}" y1="190" x2="${x}" y2="${groundY}" />`).join("")}
	`;

	const render = (stage) => {
		const isSeated = stage === "seated";
		const angle = isSeated ? 0 : 20;
		const transform = `rotate(${angle} ${centerX} ${groundY})`;
		const farPedal = isSeated ? { x: centerX - crankLength, y: centerY } : { x: centerX, y: centerY - crankLength };
		const nearPedal = isSeated ? { x: centerX + crankLength, y: centerY } : { x: centerX, y: centerY + crankLength };

		const crank = (pedal) => `
			<line class="crank" x1="${centerX}" y1="${centerY}" x2="${pedal.x}" y2="${pedal.y}" stroke-width="6" />
			<rect class="pedal" x="${pedal.x - 10}" y="${pedal.y - 5}" width="20" height="10" rx="2" />
		`;

		const hip = isSeated ? { x: centerX, y: hipY } : rotatePoint(centerX, hipY, angle);
		const shoulderY = hip.y - torsoLength;
		const headY = hip.y - headOffset;
		const saddleHand = isSeated ? { x: 365, y: 244 } : rotatePoint(370, 268, angle);
		const nearFoot = isSeated ? { x: nearPedal.x, y: nearPedal.y - 5 } : rotatePoint(nearPedal.x, nearPedal.y - 5, angle);
		const nearKnee = isSeated ? { x: 380, y: 308 } : { x: 420, y: 335 };
		const farKnee = isSeated ? { x: 350, y: 308 } : { x: 468, y: 335 };
		const farFoot = isSeated ? { x: 360, y: 380 } : { x: 495, y: 438 };

		const farLeg = `<polyline class="rider-leg rider-leg-back" points="${hip.x},${hip.y} ${farKnee.x},${farKnee.y} ${farFoot.x},${farFoot.y}" />`;
		const nearLeg = `<polyline class="rider-leg" points="${hip.x},${hip.y} ${nearKnee.x},${nearKnee.y} ${nearFoot.x},${nearFoot.y}" />`;

		const railHand = isSeated ? { x: 300, y: 190 } : { x: 370, y: 190 };
		const railElbow = isSeated ? { x: 355, y: 168 } : { x: 410, y: 185 };
		const saddleElbow = isSeated ? { x: 430, y: 190 } : { x: 470, y: 205 };
		const viewBoxTop = Math.round(headY - headRadius - 4);
		const viewBoxHeight = Math.round(groundY + 2 - viewBoxTop);
		const rider = `
			<line class="rider-torso" x1="${hip.x}" y1="${hip.y}" x2="${hip.x}" y2="${shoulderY}" />
			<circle class="rider-head" cx="${hip.x}" cy="${headY}" r="${headRadius}" />
			<polyline class="rider-arm" points="${hip.x - 10},${shoulderY + 6} ${railElbow.x},${railElbow.y} ${railHand.x},${railHand.y}" />
			<polyline class="rider-arm" points="${hip.x + 10},${shoulderY + 6} ${saddleElbow.x},${saddleElbow.y} ${saddleHand.x},${saddleHand.y}" />
			<circle class="rider-hand" cx="${railHand.x}" cy="${railHand.y}" r="5" />
			<circle class="rider-hand" cx="${saddleHand.x}" cy="${saddleHand.y}" r="5" />
		`;

		const title = isSeated ? "Seated position after mounting" : "Mounting position at a railing";
		const description = isSeated
			? "Side view of a rider seated on top of the saddle with both feet on level pedals, one hand on a railing, and the other on the back of the saddle. The seatpost is vertical."
			: "Side view of a rider at a railing before mounting, with one foot on the lower pedal, the other on the ground, one hand on the railing, and the other under the back of the saddle. The whole unicycle leans toward the rider.";

		return `
			<svg class="unicycle-art mount-svg" viewBox="0 ${viewBoxTop} 640 ${viewBoxHeight}" role="img" aria-labelledby="mounting-${stage}-title mounting-${stage}-desc">
				<title id="mounting-${stage}-title">${title}</title>
				<desc id="mounting-${stage}-desc">${description}</desc>
				${railing}
				<g class="depth"><g transform="${transform}">${crank(farPedal)}</g>${farLeg}</g>
				<g transform="${transform}">${wheel}${frame}${seat}</g>
				<g transform="${transform}">${crank(nearPedal)}</g>
				${nearLeg}
				${rider}
			</svg>
		`;
	};

	const templates = new Map();

	const getTemplate = (stage) => {
		let template = templates.get(stage);
		if (!template) {
			template = document.createElement("template");
			template.innerHTML = `
				<style>:host { display: block; }</style>
				<link rel="stylesheet" href="/assets/styles/base/reset.css">
				<link rel="stylesheet" href="/assets/styles/base/body.css">
				<link rel="stylesheet" href="/assets/styles/components/input.css">
				<link rel="stylesheet" href="/assets/posts/unicycle-guide/unicycle-guide.css">
				${render(stage)}
			`;
			templates.set(stage, template);
		}
		return template;
	};

	class MountingDiagram extends HTMLElement {
		static observedAttributes = ["stage"];

		connectedCallback() {
			if (this.shadowRoot) return;

			const stage = this.getAttribute("stage") === "seated" ? "seated" : "mount";

			this.attachShadow({ mode: "open" });
			this.shadowRoot.append(getTemplate(stage).content.cloneNode(true));
		}

		attributeChangedCallback(name, oldValue, newValue) {
			if (oldValue === newValue || !this.shadowRoot) return;

			const stage = newValue === "seated" ? "seated" : "mount";
			this.shadowRoot.replaceChildren(getTemplate(stage).content.cloneNode(true));
		}
	}

	if (!customElements.get("unicycle-mounting-diagram")) {
		customElements.define("unicycle-mounting-diagram", MountingDiagram);
	}
})();
