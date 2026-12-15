(() => {
	const palette = window.unicyclePalette;
	const CANVAS_HEIGHT = 300;
	const RIDER_MASS = 75;
	const GRAVITY = 9.81;
	const WEIGHT = RIDER_MASS * GRAVITY;
	const WHEEL_RADIUS = 55;
	const COG_DIST = 160;

	const markup = `
		<div class="demo">
			<canvas class="weight-canvas" data-canvas role="img" aria-label="Side view of a unicyclist whose weight shifts forwards and backwards as their speed changes. A green cross marks their centre of gravity.">
			</canvas>
			<div class="controls">
				<div class="slider-row">
					<label class="sr-only" for="weight-speed">Target speed</label>
					<span aria-hidden="true">Slow</span>
					<input id="weight-speed" type="range" min="0" max="10" step="0.1" value="0" data-slider />
					<span aria-hidden="true">Fast</span>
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

	const approach = (current, target, rate, dt) => current + (target - current) * (1 - Math.exp(-rate * dt));

	class WeightDistribution extends HTMLElement {
		constructor() {
			super();

			this.attachShadow({ mode: "open", delegatesFocus: true });
			this.shadowRoot.append(template.content.cloneNode(true));

			this.canvas = this.shadowRoot.querySelector("[data-canvas]");
			this.ctx = this.canvas.getContext("2d");
			this.slider = this.shadowRoot.querySelector("[data-slider]");

			this.width = 0;
			this.height = CANVAS_HEIGHT;

			this.currentSpeed = 0;
			this.wheelRotation = 0;
			this.dismountProgress = 1;
			this.lastLeanAngle = 0;
			this.lastTime = 0;
			this.frame = 0;
			this.isVisible = false;

			this.motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
			this.reducedMotion = this.motionQuery.matches;

			this.windLines = Array.from({ length: 35 }, () => ({
				x: Math.random() * 1200,
				y: Math.random() * 275,
				len: 40 + Math.random() * 100,
				vel: 1.2 + Math.random(),
				alpha: 0.15 + Math.random() * 0.4,
			}));

			this.slider.addEventListener("input", () => {
				this.updateValueText();
				if (this.reducedMotion) {
					this.snapToSlider();
				} else {
					this.updateAnimation();
				}
			});

			this.handleMotionPreference = (event) => {
				this.reducedMotion = event.matches;
				if (this.reducedMotion) this.snapToSlider();
				this.updateAnimation();
			};

			this.resize = this.resize.bind(this);
			this.animate = this.animate.bind(this);

			this.updateValueText();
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
			if (this.reducedMotion) this.snapToSlider();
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

		updateValueText() {
			this.slider.setAttribute("aria-valuetext", `Speed ${Number(this.slider.value)} out of 10`);
		}

		resize() {
			const rect = this.canvas.getBoundingClientRect();
			const width = Math.round(rect.width);
			if (!width) return;

			const dpr = window.devicePixelRatio || 1;
			this.width = width;
			this.height = CANVAS_HEIGHT;
			this.canvas.width = Math.round(width * dpr);
			this.canvas.height = Math.round(CANVAS_HEIGHT * dpr);

			this.render(this.lastLeanAngle);
		}

		needsMotion() {
			const targetSpeed = parseFloat(this.slider.value);
			return targetSpeed !== 0 || this.currentSpeed !== 0 || this.dismountProgress < 0.999;
		}

		snapToSlider() {
			const targetSpeed = parseFloat(this.slider.value);
			this.currentSpeed = targetSpeed;
			this.dismountProgress = targetSpeed === 0 ? 1 : 0;
			this.lastLeanAngle = Math.atan2(1.8 * this.currentSpeed * this.currentSpeed, WEIGHT);
			this.render(this.lastLeanAngle);
		}

		updateAnimation() {
			const shouldRun = this.isVisible && !this.reducedMotion && this.needsMotion();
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

			const targetSpeed = parseFloat(this.slider.value);
			let accel = (targetSpeed - this.currentSpeed) * 2.5;

			if (Math.abs(accel) < 0.05) {
				accel = 0;
				this.currentSpeed = targetSpeed;
			}
			this.currentSpeed += accel * dt;

			if (this.dismountProgress < 0.95) {
				this.wheelRotation += (this.currentSpeed / 0.45) * dt;
			}

			if (targetSpeed === 0 && Math.abs(this.currentSpeed) < 0.3) {
				this.dismountProgress = approach(this.dismountProgress, 1, 4, dt);
			} else {
				this.dismountProgress = approach(this.dismountProgress, 0, 6, dt);
			}
			if (this.dismountProgress < 0.001) this.dismountProgress = 0;

			if (targetSpeed === 0 && Math.abs(this.currentSpeed) < 0.001) {
				this.currentSpeed = 0;
				if (this.dismountProgress > 0.999) this.dismountProgress = 1;
			}

			if (this.currentSpeed > 6) {
				const groundY = this.height - 25;
				for (const wind of this.windLines) {
					wind.x -= this.currentSpeed * 2.5 * wind.vel;
					if (wind.x < -wind.len) {
						wind.x = this.width + Math.random() * 150;
						wind.y = Math.random() * (groundY - 10);
					}
				}
			}

			// The net horizontal force on the rider sets the lean angle.
			const totalHForce = 1.8 * this.currentSpeed * this.currentSpeed + RIDER_MASS * accel;
			const leanAngle = Math.atan2(totalHForce, WEIGHT);
			this.lastLeanAngle = leanAngle;

			this.render(leanAngle);

			if (this.isVisible && !this.reducedMotion && this.needsMotion()) {
				this.frame = requestAnimationFrame(this.animate);
			}
		}

		render(leanAngle) {
			const ctx = this.ctx;
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
			if (!this.width || !this.height) return;

			ctx.setTransform(this.canvas.width / this.width, 0, 0, this.canvas.height / this.height, 0, 0);

			const midX = this.width / 2;
			const groundY = this.height - 25;
			const axleY = groundY - WHEEL_RADIUS;

			ctx.fillStyle = palette.ground;
			ctx.fillRect(0, groundY, this.width, 3);

			if (this.currentSpeed > 6) {
				const windOpacity = Math.min(1, (this.currentSpeed - 6) / 4);
				ctx.lineWidth = 1.5;
				ctx.lineCap = "round";

				this.windLines.forEach((wind) => {
					ctx.strokeStyle = palette.metalMid;
					ctx.globalAlpha = wind.alpha * windOpacity;
					ctx.beginPath();
					ctx.moveTo(wind.x, wind.y);
					ctx.lineTo(wind.x + wind.len, wind.y);
					ctx.stroke();
				});
				ctx.globalAlpha = 1;
			}

			// Wheel and spokes rotate as the unicycle travels.
			ctx.save();
			ctx.translate(midX, axleY);
			ctx.rotate(this.wheelRotation);

			ctx.beginPath();
			ctx.arc(0, 0, WHEEL_RADIUS, 0, Math.PI * 2);
			ctx.lineWidth = 12;
			ctx.strokeStyle = palette.tyre;
			ctx.stroke();

			ctx.lineWidth = 1.5;
			ctx.strokeStyle = palette.metalLight;
			for (let i = 0; i < 6; i++) {
				ctx.beginPath();
				ctx.moveTo(-WHEEL_RADIUS + 6, 0);
				ctx.lineTo(WHEEL_RADIUS - 6, 0);
				ctx.stroke();
				ctx.rotate(Math.PI / 6);
			}
			ctx.restore();

			ctx.save();
			ctx.translate(midX, axleY);

			// As the rider dismounts, the frame blends from its lean angle to its resting tilt.
			const frameAngle = leanAngle * (1 - this.dismountProgress) + -1.0 * this.dismountProgress;

			const hipX = Math.sin(frameAngle) * 82;
			const hipY = -Math.cos(frameAngle) * 82;

			const pedalLX = 18 * Math.cos(this.wheelRotation);
			const pedalLY = 18 * Math.sin(this.wheelRotation);
			const pedalRX = 18 * Math.cos(this.wheelRotation + Math.PI);
			const pedalRY = 18 * Math.sin(this.wheelRotation + Math.PI);

			const targetFootLX = Math.sin(-1.0) * 82 - 20;
			const targetFootRX = Math.sin(-1.0) * 82 + 15;

			// Interpolate the feet from the pedals to the ground during the dismount.
			const footLX = pedalLX + (targetFootLX - pedalLX) * this.dismountProgress;
			const footLY = pedalLY + (52 - pedalLY) * this.dismountProgress;

			const footRX = pedalRX + (targetFootRX - pedalRX) * this.dismountProgress;
			const footRY = pedalRY + (52 - pedalRY) * this.dismountProgress;

			this.drawLeg(hipX, hipY, footLX, footLY, palette.metalMid);

			// Draw both cranks and pedals before the frame and legs so they sit behind them.
			ctx.save();
			ctx.lineWidth = 5;
			ctx.lineCap = "round";

			ctx.strokeStyle = palette.metalMid;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(pedalLX, pedalLY);
			ctx.stroke();
			this.drawPedalAt(pedalLX, pedalLY, palette.pedal);

			ctx.strokeStyle = palette.metalLight;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(pedalRX, pedalRY);
			ctx.stroke();
			this.drawPedalAt(pedalRX, pedalRY, palette.pedal);

			ctx.restore();

			ctx.save();
			ctx.rotate(frameAngle);
			ctx.lineWidth = 10;
			ctx.strokeStyle = palette.frame;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(0, -80);
			ctx.stroke();
			ctx.fillStyle = palette.saddle;
			ctx.beginPath();
			ctx.roundRect(-18, -88, 36, 12, 6);
			ctx.fill();
			ctx.restore();

			// The torso leans with the acceleration, returning upright as the rider dismounts.
			ctx.save();
			ctx.translate(hipX, hipY);
			const torsoAngle = leanAngle * (1 - this.dismountProgress);
			ctx.rotate(torsoAngle);

			ctx.strokeStyle = palette.rider;
			ctx.lineWidth = 20;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(6, -88);
			ctx.stroke();

			ctx.fillStyle = palette.riderHead;
			ctx.beginPath();
			ctx.arc(8, -113, 16, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();

			this.drawLeg(hipX, hipY, footRX, footRY, palette.metalDark);

			ctx.restore();

			// Centre of gravity marker, fading out as the rider dismounts.
			ctx.globalAlpha = 1 - this.dismountProgress;
			const cogX = midX + Math.sin(leanAngle) * COG_DIST;
			const cogY = axleY - Math.cos(leanAngle) * COG_DIST;

			ctx.lineWidth = 3;
			ctx.strokeStyle = palette.green;
			ctx.beginPath();
			ctx.moveTo(cogX - 12, cogY);
			ctx.lineTo(cogX + 12, cogY);
			ctx.moveTo(cogX, cogY - 12);
			ctx.lineTo(cogX, cogY + 12);
			ctx.stroke();

			ctx.beginPath();
			ctx.arc(cogX, cogY, 7, 0, Math.PI * 2);
			ctx.fillStyle = palette.metalBright;
			ctx.fill();
			ctx.stroke();

			ctx.strokeStyle = palette.green;
			ctx.beginPath();
			ctx.moveTo(cogX, cogY);
			ctx.lineTo(cogX, cogY + 70);
			ctx.lineTo(cogX - 5, cogY + 62);
			ctx.moveTo(cogX, cogY + 70);
			ctx.lineTo(cogX + 5, cogY + 62);
			ctx.stroke();
			ctx.globalAlpha = 1.0;
		}

		drawLeg(hipX, hipY, footX, footY, color) {
			const dx = footX - hipX;
			const dy = footY - hipY;

			const dist = Math.min(Math.sqrt(dx * dx + dy * dy), 99);

			// Both leg segments are 50 units long, so the law of cosines gives the angle between the thigh and the line from hip to foot.
			const alpha = Math.acos(dist / 100);
			const kneeAngle = Math.atan2(dy, dx) - alpha;

			const kx = hipX + 50 * Math.cos(kneeAngle);
			const ky = hipY + 50 * Math.sin(kneeAngle);

			this.ctx.strokeStyle = color;
			this.ctx.lineWidth = 15;
			this.ctx.lineJoin = "round";
			this.ctx.lineCap = "round";
			this.ctx.beginPath();
			this.ctx.moveTo(hipX, hipY);
			this.ctx.lineTo(kx, ky);
			this.ctx.lineTo(footX, footY);
			this.ctx.stroke();
		}

		drawPedalAt(x, y, color) {
			this.ctx.save();
			this.ctx.lineWidth = 7;
			this.ctx.strokeStyle = color;
			this.ctx.beginPath();
			this.ctx.moveTo(x - 7, y);
			this.ctx.lineTo(x + 10, y);
			this.ctx.stroke();
			this.ctx.restore();
		}
	}

	if (!customElements.get("unicycle-weight-distribution")) {
		customElements.define("unicycle-weight-distribution", WeightDistribution);
	}
})();
