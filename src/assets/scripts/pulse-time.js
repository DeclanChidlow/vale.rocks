class PulseTime {
	static DAY_MS = 86_400_000;

	constructor() {
		this.elements = document.querySelectorAll("[data-pulse-time]");
		if (!this.elements.length) return;

		this.formatter = new Intl.NumberFormat("en-AU");

		const now = new Date();
		this.update(now);
		this.schedule(now);

		document.addEventListener("visibilitychange", () => {
			if (document.hidden) return;

			const now = new Date();
			this.update(now);
			this.schedule(now);
		});
	}

	static dayDifference(start, end) {
		const startDay = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
		const endDay = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
		return Math.round((endDay - startDay) / PulseTime.DAY_MS);
	}

	update(now = new Date()) {
		const year = now.getFullYear();
		const values = {
			"days-year-end": PulseTime.dayDifference(now, new Date(year + 1, 0, 1)),
			"days-decade-end": PulseTime.dayDifference(now, new Date((Math.floor(year / 10) + 1) * 10, 0, 1)),
			"years-century-end": (Math.floor(year / 100) + 1) * 100 - year,
			"years-millennium-end": (Math.floor(year / 1000) + 1) * 1000 - year,
		};

		for (const element of this.elements) {
			const value = values[element.dataset.pulseTime];
			if (value === undefined) continue;

			const [unit] = element.dataset.pulseTime.split("-");
			const label = value === 1 ? unit.slice(0, -1) : unit;
			const verb = value === 1 ? "There is" : "There are";
			element.textContent = `${verb} ${this.formatter.format(value)} ${label}`;
		}
	}

	schedule(now = new Date()) {
		clearTimeout(this.timer);

		const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

		this.timer = setTimeout(
			() => {
				const now = new Date();
				this.update(now);
				this.schedule(now);
			},
			nextMidnight - now + 1000,
		);
	}
}

class PulseScene {
	static WIDTH = 1000;
	static HEIGHT = 90;
	static ECG_BEATS = [170, 500, 830];

	static noise(seed) {
		const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
		return value - Math.floor(value);
	}

	static clamp(value, min, max) {
		return Math.max(min, Math.min(max, value));
	}

	constructor() {
		this.intro = document.querySelector("[data-pulse-intro]");
		this.sticky = this.intro?.querySelector(".pulse-sticky");
		this.ecg = document.querySelector("[data-pulse-ecg]");
		this.sentinel = document.querySelector("[data-pulse-sentinel]");
		this.closing = document.querySelector(".pulse-closing");

		if (!this.intro) return;

		this.reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
		this.locked = false;
		this.updateLayout();

		let resizeFrame = 0;
		window.addEventListener("resize", () => {
			if (resizeFrame) return;

			resizeFrame = requestAnimationFrame(() => {
				resizeFrame = 0;
				this.updateLayout();
			});
		});

		document.fonts?.ready.then(() => this.updateLayout());

		if (this.reducedMotion) return;

		this.lastScrollAt = -Infinity;
		this.heartbeatTimeout = null;
		this.beatTimer = null;

		this.setupEcg();
		this.startHeartbeat();

		if (this.sentinel && this.ecg) {
			this.lockObserver = new IntersectionObserver(([entry]) => {
				this.locked = entry.boundingClientRect.top <= window.innerHeight;
				this.ecg.classList.toggle("is-fixed", this.locked);
			});
			this.lockObserver.observe(this.sentinel);
		}
	}

	updateLayout() {
		const rootStyle = document.documentElement.style;
		const viewportWidth = document.documentElement.clientWidth;
		const columnRect = this.intro.getBoundingClientRect();
		const closingRect = this.closing?.getBoundingClientRect();

		const isRTL = getComputedStyle(this.intro).direction === "rtl";
		rootStyle.setProperty("--pulse-viewport-width", `${viewportWidth}px`);

		const columnLeft = columnRect.left;
		const columnRight = columnRect.right;
		const columnInsetStart = isRTL ? viewportWidth - columnRight : columnLeft;
		rootStyle.setProperty("--pulse-viewport-inset", `${-columnInsetStart}px`);
		rootStyle.setProperty("--pulse-column-width", `${columnRect.width}px`);
		rootStyle.setProperty("--pulse-ecg-clip-left", `${columnLeft}px`);
		rootStyle.setProperty("--pulse-ecg-clip-right", `${Math.max(0, viewportWidth - columnRight)}px`);

		if (closingRect) {
			const closingInsetStart = isRTL ? viewportWidth - closingRect.right : closingRect.left;
			rootStyle.setProperty("--pulse-closing-inset", `${-closingInsetStart}px`);
		}
	}

	setupEcg() {
		if (!this.ecg) return;

		this.ecg.style.setProperty("--pulse-clean", `path("${this.generateEcgPath(0)}")`);
		this.ecg.style.setProperty("--pulse-noise", `path("${this.generateEcgPath(1)}")`);
		this.ecg.classList.add("is-ready");
	}

	generateEcgPath(entropy) {
		const width = PulseScene.WIDTH;
		const height = PulseScene.HEIGHT;
		const center = height / 2;
		const baseAmplitude = Math.max(0, 1 - Math.pow(entropy, 1.65));
		const spread = 1 + entropy * 1.6;
		const denom6 = 2 * (6 * spread) ** 2;
		const denom24 = 2 * (2.4 * spread) ** 2;
		const denom22 = 2 * (2.2 * spread) ** 2;
		const denom27 = 2 * (2.7 * spread) ** 2;
		const denom7 = 2 * (7 * spread) ** 2;

		const beats = PulseScene.ECG_BEATS.map((x, index) => {
			const noise = PulseScene.noise(index * 3.7 + 4.2);

			return {
				x,
				amplitude: Math.max(0, baseAmplitude * (1 - entropy * 0.45 * noise)),
				irregularity: 1 + (noise - 0.5) * 0.55 * entropy,
			};
		});

		const parts = [];
		const noiseAmplitude = Math.sin(Math.PI * Math.min(1, entropy * 1.25)) * 0.17 + entropy * 0.09;
		const hasDrift = entropy > 0 && entropy < 1;

		for (let x = 0; x <= width; x++) {
			const u = x % width;
			let signal = 0;

			if (baseAmplitude > 0) {
				for (const beat of beats) {
					const dx = u - beat.x;
					if (Math.abs(dx) > 120) continue;

					const pulse =
						0.12 * Math.exp(-((dx + 16) ** 2) / denom6) -
						0.22 * Math.exp(-((dx + 4) ** 2) / denom24) +
						Math.exp(-(dx ** 2) / denom22) -
						0.32 * Math.exp(-((dx - 4.5) ** 2) / denom27) +
						0.26 * Math.exp(-((dx - 18) ** 2) / denom7);

					signal += pulse * beat.amplitude * beat.irregularity;
				}
			}

			const theta = (u / width) * Math.PI * 2;

			if (noiseAmplitude !== 0) {
				const periodicNoise = Math.sin(theta * 7 + 0.4) * 0.34 + Math.sin(theta * 19 + 1.7 + entropy * 2) * 0.26 + Math.sin(theta * 43 + 2.3) * 0.19 + Math.sin(theta * 97 + 0.9) * 0.13;
				signal += periodicNoise * noiseAmplitude;
			}

			const drift = hasDrift ? Math.sin(theta * 2 + 1.1) * entropy * (1 - entropy) * 12 : 0;
			const y = PulseScene.clamp(center + signal * 32 + drift, 4, height - 4);
			parts.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(2)}`);
		}

		return parts.join(" ");
	}

	startHeartbeat() {
		const tick = () => {
			this.beatTimer = null;

			if (document.hidden || this.locked || performance.now() - this.lastScrollAt > 900) return;

			const decay = parseFloat(getComputedStyle(this.sticky).getPropertyValue("--pulse-decay")) || 0;
			if (1 - decay > 0.12) this.triggerBeat();

			this.beatTimer = setTimeout(tick, 1100);
		};

		window.addEventListener(
			"scroll",
			() => {
				this.lastScrollAt = performance.now();
				if (this.beatTimer === null && !this.locked) this.beatTimer = setTimeout(tick, 550);
			},
			{ passive: true },
		);
	}

	triggerBeat() {
		if (!this.ecg) return;

		this.ecg.classList.add("is-beating");

		clearTimeout(this.heartbeatTimeout);
		this.heartbeatTimeout = setTimeout(() => this.ecg.classList.remove("is-beating"), 460);
	}
}

const initPulseTime = () => {
	new PulseTime();
	new PulseScene();
};

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initPulseTime);
} else {
	initPulseTime();
}
