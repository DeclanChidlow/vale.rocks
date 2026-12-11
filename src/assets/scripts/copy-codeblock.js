class CodeBlockCopy {
	constructor() {
		this.codeBlocks = document.querySelectorAll("pre code");
		this.init();
	}

	copyIcon() {
		return `<svg viewBox="0 -960 960 960" aria-hidden="true" focusable="false"><path d="M280-240v-640h520v640H280Zm80-80h360v-480H360v480ZM120-80v-640h80v560h440v80H120Zm240-240v-480 480Z"/></svg>`;
	}

	checkIcon() {
		return `<svg viewBox="0 -960 960 960" aria-hidden="true" focusable="false"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>`;
	}

	createButton(id) {
		const button = document.createElement("button");
		button.className = "copy-button";
		button.setAttribute("aria-label", "Copy codeblock");
		button.innerHTML = this.copyIcon();
		button.setAttribute("aria-describedby", id);
		return button;
	}

	async copyCode(codeBlock, button) {
		try {
			await navigator.clipboard.writeText(codeBlock.innerText);
			button.innerHTML = this.checkIcon();
			button.setAttribute("aria-label", "Codeblock copied");
			button.classList.add("copied");
			setTimeout(() => {
				button.innerHTML = this.copyIcon();
				button.setAttribute("aria-label", "Copy codeblock");
				button.classList.remove("copied");
			}, 2000);
		} catch (err) {
			console.error("Failed to copy:", err);
			button.innerHTML = "!";
			button.setAttribute("aria-label", "Copy failed");
			button.classList.add("error");
			setTimeout(() => {
				button.innerHTML = this.copyIcon();
				button.setAttribute("aria-label", "Copy codeblock");
				button.classList.remove("error");
			}, 2000);
		}
	}

	init() {
		this.codeBlocks.forEach((code, i) => {
			const pre = code.parentElement;
			const wrapper = document.createElement("div");
			wrapper.className = "code-block-wrapper";
			wrapper.dir = "ltr";

			const id = `code-block-${i}`;
			code.id = id;

			const button = this.createButton(id);
			button.addEventListener("click", () => this.copyCode(code, button));

			pre.parentNode.insertBefore(wrapper, pre);
			wrapper.appendChild(pre);
			wrapper.insertBefore(button, pre);
		});
	}
}

document.addEventListener("DOMContentLoaded", () => new CodeBlockCopy());
