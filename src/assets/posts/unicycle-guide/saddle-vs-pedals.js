(() => {
	const palette = window.unicyclePalette;
	const DESIGN_WIDTH = 800;
	const DESIGN_HEIGHT = 450;
	const HORIZON_Y = 180;
	const CENTER_X = DESIGN_WIDTH / 2;
	const GROUND_Y = DESIGN_HEIGHT - 40;

	const markup = `
		<div class="demo">
			<canvas class="canvas-sky" data-canvas width="800" height="450" role="img" aria-label="Rear view of a unicyclist. Weight on the saddle keeps the unicycle upright, while weight on the pedals makes it wobble from side to side.">
			</canvas>
			<div class="controls">
				<fieldset class="radio-controls">
					<legend class="sr-only">Weight distribution</legend>
					<label>
						<input type="radio" name="weight-distribution" value="saddle" checked />
						Weight on Saddle
					</label>
					<label>
						<input type="radio" name="weight-distribution" value="pedals" />
						Weight on Pedals
					</label>
				</fieldset>
				<button type="button" data-action="toggle">Pause Demo</button>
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

	const approach = (current, target, rate, dt) => current + (target - current) * (1 - Math.exp(-rate * dt));

	class SaddleVsPedals extends HTMLElement {
		constructor() {
			super();

			this.attachShadow({ mode: "open", delegatesFocus: true });
			this.shadowRoot.append(template.content.cloneNode(true));

			this.canvas = this.shadowRoot.querySelector("[data-canvas]");
			this.ctx = this.canvas.getContext("2d");
			this.canvas.style.setProperty("--design-aspect", `${DESIGN_WIDTH} / ${DESIGN_HEIGHT}`);
			this.canvas.style.setProperty("--crop-aspect", `${DESIGN_WIDTH / 2} / ${DESIGN_HEIGHT}`);
			this.toggleButton = this.shadowRoot.querySelector('[data-action="toggle"]');
			this.weightMode = "saddle";

			this.currentLean = 0;
			this.pedalAngle = 0;
			this.forwardTime = 0;
			this.standProgress = 0;
			this.lastTime = 0;
			this.frame = 0;
			this.isVisible = false;

			this.width = DESIGN_WIDTH;
			this.height = DESIGN_HEIGHT;

			this.motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
			this.paused = this.motionQuery.matches;
			this.hasToggledPause = false;
			this.toggleButton.textContent = this.paused ? "Play Demo" : "Pause Demo";

			this.shadowRoot.querySelectorAll('input[name="weight-distribution"]').forEach((radio) => {
				radio.addEventListener("change", () => {
					if (!radio.checked) return;
					this.weightMode = radio.value;
					if (this.paused) {
						this.snapToState();
						this.draw();
					}
				});
			});

			this.toggleButton.addEventListener("click", () => {
				this.hasToggledPause = true;
				this.setPaused(!this.paused);
			});

			this.handleMotionPreference = (event) => {
				if (!this.hasToggledPause) this.setPaused(event.matches);
			};

			this.resize = this.resize.bind(this);
			this.animate = this.animate.bind(this);
		}

		connectedCallback() {
			this.visibilityObserver?.disconnect();
			this.visibilityObserver = new IntersectionObserver(
				(entries) => {
					this.isVisible = entries[entries.length - 1].isIntersecting;
					this.updateAnimation();
				},
				{ rootMargin: "200px 0px" },
			);
			this.visibilityObserver.observe(this);

			this.resizeObserver?.disconnect();
			this.resizeObserver = new ResizeObserver(this.resize);
			this.resizeObserver.observe(this.canvas);
			this.resize();

			this.motionQuery.addEventListener("change", this.handleMotionPreference);
			this.updateAnimation();
			if (this.paused) this.draw();
		}

		disconnectedCallback() {
			this.visibilityObserver?.disconnect();
			this.visibilityObserver = null;
			this.resizeObserver?.disconnect();
			this.resizeObserver = null;
			this.motionQuery.removeEventListener("change", this.handleMotionPreference);
			cancelAnimationFrame(this.frame);
			this.frame = 0;
		}

		resize() {
			const rect = this.canvas.getBoundingClientRect();
			if (!rect.width || !rect.height) return;

			const dpr = window.devicePixelRatio || 1;
			const width = Math.round(rect.width * dpr);
			const height = Math.round(rect.height * dpr);
			if (this.canvas.width !== width || this.canvas.height !== height) {
				this.canvas.width = width;
				this.canvas.height = height;
			}

			if (this.paused) this.draw();
		}

		setPaused(paused) {
			this.paused = paused;
			this.toggleButton.textContent = paused ? "Play Demo" : "Pause Demo";
			this.updateAnimation();
			if (paused) this.draw();
		}

		snapToState() {
			const weightOnPedals = this.weightMode === "pedals";
			this.currentLean = weightOnPedals ? Math.cos(this.pedalAngle) * 0.35 : 0;
			this.standProgress = weightOnPedals ? 1 : 0;
		}

		updateAnimation() {
			const shouldRun = this.isVisible && !this.paused;
			if (shouldRun) {
				if (!this.frame) {
					this.lastTime = performance.now();
					this.frame = requestAnimationFrame(this.animate);
				}
			} else if (this.frame) {
				cancelAnimationFrame(this.frame);
				this.frame = 0;
			}
		}

		animate(now) {
			this.frame = 0;
			const dt = Math.min(Math.max((now - this.lastTime) / 1000, 0), 0.05);
			this.lastTime = now;

			this.pedalAngle += 9 * dt;
			this.forwardTime += 300 * dt;

			const weightOnPedals = this.weightMode === "pedals";
			const targetLean = weightOnPedals ? Math.cos(this.pedalAngle) * 0.35 : 0;
			const targetStand = weightOnPedals ? 1 : 0;

			this.currentLean = approach(this.currentLean, targetLean, 5, dt);
			this.standProgress = approach(this.standProgress, targetStand, 5, dt);

			this.draw();

			if (this.isVisible && !this.paused) {
				this.frame = requestAnimationFrame(this.animate);
			}
		}

		draw() {
			const ctx = this.ctx;
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
			if (!this.canvas.width || !this.canvas.height) return;

			// Scale uniformly to the canvas height and centre the scene horizontally, so that a taller canvas crops the sides evenly around the rider.
			const scale = this.canvas.height / this.height;
			ctx.setTransform(scale, 0, 0, scale, (this.canvas.width - this.width * scale) / 2, 0);

			ctx.fillStyle = palette.road;
			ctx.fillRect(0, HORIZON_Y, this.width, this.height - HORIZON_Y);

			this.drawRoad(this.currentLean);
			this.drawUnicyclist(this.currentLean);
		}

		drawRoad(lean) {
			// The control points keep the road straight under the rider while swinging the horizon from side to side with the lean.
			const curveStrength = lean * -300;
			const horizonShift = lean * -100;

			this.ctx.save();
			this.ctx.beginPath();
			this.ctx.rect(0, HORIZON_Y, this.width, this.height - HORIZON_Y);
			this.ctx.clip();

			this.ctx.lineWidth = 4;
			this.ctx.lineCap = "round";

			for (let i = -2; i <= 2; i++) {
				const startX = CENTER_X + i * 250;
				const endX = CENTER_X + i * 30 + horizonShift;

				const cp1X = CENTER_X + i * 170;
				const cp1Y = this.height - 80;

				const cp2X = CENTER_X + i * 90 + curveStrength * 0.7;
				const cp2Y = HORIZON_Y + 60;

				this.ctx.beginPath();
				this.ctx.moveTo(startX, this.height);
				this.ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, HORIZON_Y);

				if (i === 0) {
					this.ctx.strokeStyle = palette.roadLine;
					this.ctx.setLineDash([30, 30]);
					this.ctx.lineDashOffset = this.forwardTime;
				} else {
					this.ctx.strokeStyle = palette.roadEdge;
					this.ctx.setLineDash([]);
				}
				this.ctx.stroke();
			}

			this.ctx.restore();
		}

		drawUnicyclist(lean) {
			const leftPedalY = -70 + Math.sin(this.pedalAngle) * 35;
			const rightPedalY = -70 + Math.sin(this.pedalAngle + Math.PI) * 35;

			this.ctx.save();
			this.ctx.translate(CENTER_X, GROUND_Y);

			// The wheel and frame rock with the lean; the rider stays upright above them.
			const frameTilt = lean * 0.4;

			this.ctx.save();
			this.ctx.rotate(frameTilt);

			this.ctx.fillStyle = palette.metalLight;
			this.ctx.fillRect(-22, -73, 44, 6);

			this.ctx.fillStyle = palette.tyreDark;
			this.ctx.beginPath();
			this.ctx.roundRect(-10, -140, 20, 140, 10);
			this.ctx.fill();

			this.ctx.strokeStyle = palette.frame;
			this.ctx.lineWidth = 10;
			this.ctx.lineCap = "round";
			this.ctx.lineJoin = "round";

			this.ctx.beginPath();
			this.ctx.moveTo(-18, -70);
			this.ctx.lineTo(-12, -150);
			this.ctx.moveTo(18, -70);
			this.ctx.lineTo(12, -150);
			this.ctx.stroke();

			this.ctx.beginPath();
			this.ctx.moveTo(0, -150);
			this.ctx.lineTo(0, -180);
			this.ctx.moveTo(-11, -153);
			this.ctx.lineTo(11, -153);
			this.ctx.stroke();

			this.ctx.fillStyle = palette.saddle;
			this.ctx.beginPath();
			this.ctx.roundRect(-20, -192, 40, 24, 8);
			this.ctx.fill();

			this.ctx.strokeStyle = palette.metalBright;
			this.ctx.lineWidth = 8;
			this.ctx.lineCap = "round";
			this.ctx.beginPath();
			this.ctx.moveTo(-20, -70);
			this.ctx.lineTo(-20, leftPedalY);
			this.ctx.moveTo(20, -70);
			this.ctx.lineTo(20, rightPedalY);
			this.ctx.stroke();

			this.ctx.restore();

			const hipY = -190 - this.standProgress * 28;

			// Rotate the pedal positions into world space so the legs reach them.
			const cosF = Math.cos(frameTilt);
			const sinF = Math.sin(frameTilt);

			const gLeftPedalX = -20 * cosF - leftPedalY * sinF;
			const gLeftPedalY = -20 * sinF + leftPedalY * cosF;

			const gRightPedalX = 20 * cosF - rightPedalY * sinF;
			const gRightPedalY = 20 * sinF + rightPedalY * cosF;

			// Legs connect the hips to the pedals; the pedals are drawn over them afterwards.
			this.ctx.strokeStyle = palette.metalMid;
			this.ctx.lineWidth = 18;
			this.ctx.lineCap = "round";
			this.ctx.lineJoin = "round";

			const leftKneeX = (-10 + gLeftPedalX) / 2 - 15 * (1 - this.standProgress * 0.5);
			const leftKneeY = (hipY + gLeftPedalY) / 2;
			this.ctx.beginPath();
			this.ctx.moveTo(-10, hipY);
			this.ctx.lineTo(leftKneeX, leftKneeY);
			this.ctx.lineTo(gLeftPedalX, gLeftPedalY - 5);
			this.ctx.stroke();

			const rightKneeX = (10 + gRightPedalX) / 2 + 15 * (1 - this.standProgress * 0.5);
			const rightKneeY = (hipY + gRightPedalY) / 2;
			this.ctx.beginPath();
			this.ctx.moveTo(10, hipY);
			this.ctx.lineTo(rightKneeX, rightKneeY);
			this.ctx.lineTo(gRightPedalX, gRightPedalY - 5);
			this.ctx.stroke();

			this.ctx.save();
			this.ctx.rotate(frameTilt);
			this.ctx.fillStyle = palette.pedal;
			this.ctx.fillRect(-35, leftPedalY - 4, 15, 8);
			this.ctx.fillRect(20, rightPedalY - 4, 15, 8);
			this.ctx.restore();

			// The rider stays upright, counter-balancing the wheel beneath them.
			this.ctx.save();
			this.ctx.translate(0, hipY);

			this.ctx.strokeStyle = palette.rider;
			this.ctx.lineWidth = 28;
			this.ctx.beginPath();
			this.ctx.moveTo(0, 0);
			this.ctx.lineTo(0, -90);
			this.ctx.stroke();

			this.ctx.fillStyle = palette.riderHead;
			this.ctx.beginPath();
			this.ctx.arc(0, -125, 22, 0, Math.PI * 2);
			this.ctx.fill();

			const twistShift = lean * -12;
			this.ctx.strokeStyle = palette.riderAccent;
			this.ctx.lineWidth = 7;
			this.ctx.beginPath();
			this.ctx.moveTo(twistShift * 0.6, -145);
			this.ctx.quadraticCurveTo(twistShift * 1.2, -125, twistShift * 0.8, -105);
			this.ctx.stroke();

			// Arms flare out on the falling side for balance.
			const lShoulderX = -14;
			const rShoulderX = 14;

			const leftFlare = lean < 0 ? Math.abs(lean) * 35 : 0;
			const rightFlare = lean > 0 ? lean * 35 : 0;

			const lElbowX = -28 - leftFlare;
			const lElbowY = -40 - leftFlare * 0.3;

			const rElbowX = 28 + rightFlare;
			const rElbowY = -40 - rightFlare * 0.3;

			const lHandX = -32 - leftFlare * 1.2;
			const lHandY = 10 - leftFlare * 0.8;

			const rHandX = 32 + rightFlare * 1.2;
			const rHandY = 10 - rightFlare * 0.8;

			this.ctx.strokeStyle = palette.rider;
			this.ctx.lineWidth = 12;
			this.ctx.beginPath();

			this.ctx.moveTo(lShoulderX, -85);
			this.ctx.lineTo(lElbowX, lElbowY);
			this.ctx.lineTo(lHandX, lHandY);

			this.ctx.moveTo(rShoulderX, -85);
			this.ctx.lineTo(rElbowX, rElbowY);
			this.ctx.lineTo(rHandX, rHandY);

			this.ctx.stroke();

			this.ctx.restore();
			this.ctx.restore();
		}
	}

	if (!customElements.get("unicycle-saddle-vs-pedals")) {
		customElements.define("unicycle-saddle-vs-pedals", SaddleVsPedals);
	}
})();
