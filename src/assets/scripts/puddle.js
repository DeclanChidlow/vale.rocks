// Originally based on Puddle.js
// https://batmannair.com/puddle.js/

const CONFIG = {
	DEFAULT_UPDATE_INTERVAL: 100,
	MIN_NODE_SIZE: 20,
	MAX_NODE_COUNT: 1800,
	MAX_RIPPLE_STRENGTH: 100.0,
	FORCE_DAMPENING_RATIO: 0.85,
	FORCE_CUTOFF: 2,
	ASCII_SHADES: [..." .,:-=+*#%@"],
	MOUSE_DELAY: 500,
};

const SHADE_STEP = 100 / (CONFIG.ASCII_SHADES.length - 1);

function getShade(force) {
	const clampedForce = Math.max(0, Math.min(100, force));
	return CONFIG.ASCII_SHADES[Math.ceil(clampedForce / SHADE_STEP)];
}

class AsciiRenderer {
	constructor(container, numRows, numCols, nodeSize) {
		this.numRows = numRows;
		this.numCols = numCols;
		this.chars = Array.from({ length: numRows }, () => new Array(numCols).fill(" "));
		this.isDirty = false;

		container.style.setProperty("--puddle-node-size", `${nodeSize}px`);
		container.textContent = this.chars.map((row) => row.join("")).join("\n");
		this.textNode = container.firstChild;
	}

	set(xx, yy, shade) {
		if (this.chars[yy][xx] === shade) return;

		this.chars[yy][xx] = shade;
		this.isDirty = true;
	}

	flush() {
		if (!this.isDirty) return;

		this.textNode.nodeValue = this.chars.map((row) => row.join("")).join("\n");
		this.isDirty = false;
	}
}

class PuddleData {
	constructor(numRows, numCols, renderer) {
		this.numRows = numRows;
		this.numCols = numCols;
		this.renderer = renderer;
		this.stride = numCols + 2;

		const paddedRows = numRows + 2;
		const size = paddedRows * this.stride;

		this.current = new Float64Array(size);
		this.next = new Float64Array(size);
		this.queued = new Uint8Array(size);
		this.updateQueue = new Int32Array(size);
		this.updateLen = 0;
		this.drawQueue = new Int32Array(size);
		this.mouseThrottleMap = new Float64Array(size);

		this.maxRippleStrength = CONFIG.MAX_RIPPLE_STRENGTH;
		this.forceDampeningRatio = CONFIG.FORCE_DAMPENING_RATIO;
		this.forceCutOff = CONFIG.FORCE_CUTOFF;

		this.borderIndices = [];

		for (let yy = 0; yy < paddedRows; yy++) {
			for (let xx = 0; xx < this.stride; xx++) {
				if (xx === 0 || xx === this.stride - 1 || yy === 0 || yy === paddedRows - 1) {
					const index = yy * this.stride + xx;
					this.queued[index] = 1;
					this.borderIndices.push(index);
				}
			}
		}
	}

	getIndex(xx, yy) {
		return (yy + 1) * this.stride + (xx + 1);
	}

	#enqueue(index) {
		if (this.queued[index]) return;

		this.queued[index] = 1;
		this.updateQueue[this.updateLen++] = index;
	}

	#enqueueNeighbors(index) {
		const stride = this.stride;

		this.#enqueue(index - stride - 1);
		this.#enqueue(index - stride);
		this.#enqueue(index - stride + 1);
		this.#enqueue(index - 1);
		this.#enqueue(index + 1);
		this.#enqueue(index + stride - 1);
		this.#enqueue(index + stride);
		this.#enqueue(index + stride + 1);
	}

	startRipple(xx, yy, strength = this.maxRippleStrength) {
		const index = this.getIndex(xx, yy);
		this.current[index] = strength;
		this.renderer.set(xx, yy, getShade(strength));
		this.renderer.flush();
		this.#enqueueNeighbors(index);
	}

	updateElements() {
		const end = this.updateLen;
		if (!end) return;

		const { current, next, queued, updateQueue, drawQueue, forceDampeningRatio, forceCutOff, stride } = this;
		let drawLen = 0;

		for (let i = 0; i < end; i++) {
			const index = updateQueue[i];
			queued[index] = 0;

			const neighborSum = current[index - stride] + current[index + stride] + current[index + 1] + current[index - 1];
			let force = (neighborSum / 2 - next[index]) * forceDampeningRatio;
			if (Math.abs(force) < forceCutOff) force = 0;

			next[index] = force;
			drawQueue[drawLen++] = index;
		}
		this.updateLen = 0;

		const renderer = this.renderer;

		for (let i = 0; i < drawLen; i++) {
			const index = drawQueue[i];
			const force = next[index];
			const yy = ((index / stride) | 0) - 1;
			const xx = index - (yy + 1) * stride - 1;

			renderer.set(xx, yy, getShade(force));

			next[index] = current[index];
			current[index] = force;

			this.#enqueueNeighbors(index);
		}

		renderer.flush();
	}

	hasActiveForces() {
		const { current, next } = this;

		for (let i = 0; i < current.length; i++) {
			if (current[i] !== 0 || next[i] !== 0) return true;
		}

		return false;
	}

	resetQueue() {
		this.updateLen = 0;
		this.queued.fill(0);

		for (const index of this.borderIndices) {
			this.queued[index] = 1;
		}
	}
}

class Puddle {
	constructor(queryElement, updateInterval = CONFIG.DEFAULT_UPDATE_INTERVAL) {
		this.parentNode = document.querySelector(queryElement);
		if (!this.parentNode) {
			throw new Error(`Element ${queryElement} not found`);
		}

		this.updateInterval = updateInterval;
		this.nodeSize = CONFIG.MIN_NODE_SIZE;
		this._rafId = 0;
		this.lastUpdate = 0;

		this.resizeHandler = this.#resizeHandler.bind(this);
		this.updateLoop = this.#updateLoop.bind(this);
		window.addEventListener("resize", this.resizeHandler);

		this.#setupDelegatedListeners();
		this.setupGrid();
	}

	#setupDimensions() {
		const { clientWidth, clientHeight } = this.parentNode;
		const lesserDimension = Math.min(clientHeight, clientWidth);

		// Keep cells large enough that the monospace glyphs do not crowd each other.
		const baseNodeSize = Math.max(CONFIG.MIN_NODE_SIZE, (lesserDimension * 3) / 100);
		const areaNodeSize = Math.sqrt((clientWidth * clientHeight) / CONFIG.MAX_NODE_COUNT);
		this.nodeSize = Math.max(baseNodeSize, areaNodeSize);
		this.numRows = Math.max(1, Math.floor(clientHeight / this.nodeSize));
		this.numCols = Math.max(1, Math.floor(clientWidth / this.nodeSize));
	}

	#resizeHandler() {
		clearTimeout(this._resizeTimeout);
		this._resizeTimeout = setTimeout(() => {
			this.setupGrid();
		}, 150);
	}

	#setupDelegatedListeners() {
		if (this._listenersSetup) return;
		this._listenersSetup = true;

		const locate = (event) => {
			const xx = Math.floor(event.offsetX / this.nodeSize);
			const yy = Math.floor(event.offsetY / this.nodeSize);

			if (xx < 0 || xx >= this.numCols || yy < 0 || yy >= this.numRows) return null;
			return [xx, yy];
		};

		this.parentNode.addEventListener("click", (event) => {
			const point = locate(event);
			if (point) this.#startRipple(point[0], point[1]);
		});

		this.parentNode.addEventListener("pointermove", (event) => {
			if (event.pointerType !== "mouse") return;

			const point = locate(event);
			if (!point) return;

			const [xx, yy] = point;
			const index = this.data.getIndex(xx, yy);
			const now = Date.now();

			if (now - this.data.mouseThrottleMap[index] < CONFIG.MOUSE_DELAY) return;
			this.data.mouseThrottleMap[index] = now;

			this.#startRipple(xx, yy);
		});
	}

	#startRipple(xx, yy) {
		this.data.startRipple(xx, yy);
		this.#startUpdateLoop();
	}

	#startUpdateLoop() {
		if (this._rafId) return;

		this.lastUpdate = performance.now();
		this._rafId = requestAnimationFrame(this.updateLoop);
	}

	#stopUpdateLoop() {
		if (!this._rafId) return;

		cancelAnimationFrame(this._rafId);
		this._rafId = 0;
	}

	#updateLoop(now) {
		this._rafId = 0;

		if (now - this.lastUpdate >= this.updateInterval) {
			this.lastUpdate = now;
			this.data.updateElements();

			// Active waves are always left to run to completion, even off-screen.
			if (!this.data.hasActiveForces()) {
				this.data.resetQueue();
				return;
			}
		}

		this._rafId = requestAnimationFrame(this.updateLoop);
	}

	setupGrid() {
		this.#stopUpdateLoop();
		this.#setupDimensions();

		const renderer = new AsciiRenderer(this.parentNode, this.numRows, this.numCols, this.nodeSize);
		this.data = new PuddleData(this.numRows, this.numCols, renderer);
	}
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
	try {
		new Puddle("#puddle-container");
	} catch (error) {
		console.error("Failed to initialize puddle:", error);
	}
}

export default Puddle;
