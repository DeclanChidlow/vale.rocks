(() => {
	const MAX_SPEED = 210;
	const FRICTION = 100;

	const markup = `
		<div class="demo freewheel-demo" role="group" aria-label="Fixed wheel and freewheel comparison" aria-describedby="freewheel-description">
			<p id="freewheel-description" class="sr-only">A fixed wheel on the left and a freewheel on the right. Use the buttons to pedal forwards, pedal backwards, or stop pedalling.</p>
			<div class="wheels">
				<div class="unicycle">
					<p class="label">Fixed Wheel</p>
					<div class="wheel-container">
						<div class="wheel" data-wheel="fixed"></div>
						<div class="crank" data-crank="fixed">
							<div class="pedal pedal-left"></div>
							<div class="pedal pedal-right"></div>
						</div>
						<div class="axle"></div>
					</div>
				</div>
				<div class="unicycle">
					<p class="label">Freewheel</p>
					<div class="wheel-container">
						<div class="wheel" data-wheel="free"></div>
						<div class="crank" data-crank="free">
							<div class="pedal pedal-left"></div>
							<div class="pedal pedal-right"></div>
						</div>
						<div class="axle"></div>
					</div>
				</div>
			</div>
			<div class="controls">
				<button type="button" data-action="forward">Pedal Forwards</button>
				<button type="button" data-action="back">Pedal Backwards</button>
				<button type="button" data-action="stop" hidden>Stop Pedalling</button>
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

	class FreeVsFixed extends HTMLElement {
		constructor() {
			super();

			this.attachShadow({ mode: "open", delegatesFocus: true });
			this.shadowRoot.append(template.content.cloneNode(true));

			this.mode = "stop";
			this.pedalAngle = 0;
			this.fixedWheelAngle = 0;
			this.freeWheelAngle = 0;
			this.pedalSpeed = 0;
			this.freeWheelSpeed = 0;
			this.lastTime = 0;
			this.frame = 0;
			this.isVisible = false;

			this.forwardButton = this.shadowRoot.querySelector('[data-action="forward"]');
			this.backButton = this.shadowRoot.querySelector('[data-action="back"]');
			this.stopButton = this.shadowRoot.querySelector('[data-action="stop"]');
			this.crankFixed = this.shadowRoot.querySelector('[data-crank="fixed"]');
			this.wheelFixed = this.shadowRoot.querySelector('[data-wheel="fixed"]');
			this.crankFree = this.shadowRoot.querySelector('[data-crank="free"]');
			this.wheelFree = this.shadowRoot.querySelector('[data-wheel="free"]');
			this.pedals = this.shadowRoot.querySelectorAll(".pedal");

			this.animate = this.animate.bind(this);

			this.forwardButton.addEventListener("click", () => this.setMode("forward"));
			this.backButton.addEventListener("click", () => this.setMode("back"));
			this.stopButton.addEventListener("click", () => this.setMode("stop"));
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
			this.updateAnimation();
		}

		disconnectedCallback() {
			this.visibilityObserver?.disconnect();
			this.visibilityObserver = null;
			cancelAnimationFrame(this.frame);
			this.frame = 0;
		}

		setMode(newMode) {
			this.mode = newMode;

			if (this.mode === "stop") {
				this.forwardButton.hidden = false;
				this.backButton.hidden = false;
				this.stopButton.hidden = true;
				this.pedalSpeed = 0;
				this.forwardButton.focus({ preventScroll: true });
			} else {
				this.forwardButton.hidden = true;
				this.backButton.hidden = true;
				this.stopButton.hidden = false;
				this.pedalSpeed = this.mode === "forward" ? MAX_SPEED : -MAX_SPEED;
				this.stopButton.focus({ preventScroll: true });
			}

			this.updateAnimation();
		}

		needsAnimation() {
			return this.isVisible && (this.mode !== "stop" || this.freeWheelSpeed > 0);
		}

		updateAnimation() {
			if (this.needsAnimation()) {
				if (!this.frame) {
					this.lastTime = performance.now();
					this.frame = requestAnimationFrame(this.animate);
				}
			} else if (this.frame) {
				cancelAnimationFrame(this.frame);
				this.frame = 0;
			}
		}

		render() {
			this.crankFixed.style.rotate = `${this.pedalAngle}deg`;
			this.wheelFixed.style.rotate = `${this.fixedWheelAngle}deg`;
			this.crankFree.style.rotate = `${this.pedalAngle}deg`;
			this.wheelFree.style.rotate = `${this.freeWheelAngle}deg`;

			this.pedals.forEach((pedal) => {
				pedal.style.rotate = `${-this.pedalAngle}deg`;
			});
		}

		animate(now) {
			this.frame = 0;
			const dt = Math.min(Math.max((now - this.lastTime) / 1000, 0), 0.05);
			this.lastTime = now;

			this.pedalAngle += this.pedalSpeed * dt;
			this.fixedWheelAngle = this.pedalAngle;

			if (this.mode === "forward") {
				this.freeWheelSpeed = this.pedalSpeed;
			} else if (this.freeWheelSpeed > 0) {
				this.freeWheelSpeed = Math.max(0, this.freeWheelSpeed - FRICTION * dt);
			}
			this.freeWheelAngle += this.freeWheelSpeed * dt;

			this.render();

			if (this.mode === "stop" && this.freeWheelSpeed <= 0) {
				this.freeWheelSpeed = 0;
				return;
			}

			if (this.needsAnimation()) {
				this.frame = requestAnimationFrame(this.animate);
			}
		}
	}

	if (!customElements.get("unicycle-free-vs-fixed")) {
		customElements.define("unicycle-free-vs-fixed", FreeVsFixed);
	}
})();
