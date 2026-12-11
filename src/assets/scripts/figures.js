class FigureGlowLightbox {
	constructor() {
		this.figures = document.querySelectorAll("figure:has(img, svg)");
		this.figures.forEach((figure) => this.setupFigure(figure));
	}

	setupFigure(figure) {
		if (figure.querySelector("img")) {
			this.addBlurEffect(figure);
		}

		const dialog = this.createDialog(figure);
		document.body.appendChild(dialog);

		const button = document.createElement("button");
		button.innerHTML = `<svg viewBox="0 -960 960 960" aria-hidden="true" focusable="false"><path d="M144-144v-192h72v120h120v72H144Zm480 0v-72h120v-120h72v192H624ZM144-624v-192h192v72H216v120h-72Zm600 0v-120H624v-72h192v192h-72Z"/></svg>`;
		button.setAttribute("aria-label", "Open figure lightbox");
		button.className = "open";
		figure.appendChild(button);

		const openLightbox = () => dialog.showModal();
		button.addEventListener("click", openLightbox);

		// Make the image a lightbox trigger. Can't achieve with button hitbox covering the image, as that breaks secondary-clicks and similar.
		const mediaElement = figure.querySelector("img, svg");
		if (mediaElement) {
			mediaElement.addEventListener("click", openLightbox);
		}

		const closeLightbox = () => dialog.close();
		dialog.querySelector(".close").addEventListener("click", closeLightbox);
		dialog.addEventListener("keydown", (e) => e.key === "Escape" && closeLightbox());
		dialog.addEventListener("click", (e) => {
			if (e.target === dialog) closeLightbox();
		});
	}

	createDialog(figure) {
		const dialog = document.createElement("dialog");
		dialog.ariaLabel = "Image Lightbox";
		dialog.className = "lightbox";

		const mediaToClone = figure.querySelector("picture") || figure.querySelector("img") || figure.querySelector("svg");
		const content = mediaToClone.cloneNode(true);

		// Removing title/desc IDs prevents duplicating IDs by having them in both the lightbox and in the main page flow.
		content.setAttribute("aria-hidden", "true");
		content.removeAttribute("aria-labelledby");
		content.removeAttribute("aria-describedby");
		content.querySelectorAll("title, desc").forEach((element) => element.removeAttribute("id"));

		const contentMedia = content.querySelector("img") || content;
		contentMedia.classList.add(...figure.classList);

		dialog.append(content);

		const figcaption = figure.querySelector("figcaption");
		if (figcaption) {
			const caption = figcaption.cloneNode(true);
			caption.className = "caption";
			dialog.appendChild(caption);
		}

		const tagName = content.tagName.toLowerCase();

		const addAltText = (label, text) => {
			if (!text) return;

			const altElement = document.createElement("p");
			altElement.className = "alt-text";
			altElement.textContent = `${label}: ${text}`;
			dialog.appendChild(altElement);
		};

		if (tagName === "svg") {
			const title = content.querySelector("title")?.textContent.trim();
			const description = content.querySelector("desc")?.textContent.trim();

			if (title && description) {
				addAltText("Concise Alt Text", title);
				addAltText("Detailed Alt Text", description);
			} else {
				addAltText("Alt Text", title || description);
			}
		} else if (tagName === "picture") {
			addAltText("Alt Text", content.querySelector("img")?.getAttribute("alt"));
		} else {
			addAltText("Alt Text", content.getAttribute("alt"));
		}

		const button = document.createElement("button");
		button.innerHTML = `<svg viewBox="0 -960 960 960" aria-hidden="true" focusable="false"><path d="m291-240-51-51 189-189-189-189 51-51 189 189 189-189 51 51-189 189 189 189-51 51-189-189-189 189Z"/></svg>`;
		button.setAttribute("aria-label", "Close lightbox");
		button.className = "close";
		dialog.append(button);

		return dialog;
	}

	addBlurEffect(figure) {
		const img = figure.querySelector("img");
		if (!img) return;

		const elementToWrap = figure.querySelector("picture") || img;

		const wrapper = document.createElement("div");
		wrapper.className = "figure-content-wrapper";

		const blur = document.createElement("div");
		blur.className = "blur";

		const updateBlurBackground = () => {
			blur.style.backgroundImage = `url('${img.currentSrc || img.src}')`;
		};

		updateBlurBackground();
		img.addEventListener("load", updateBlurBackground);

		wrapper.appendChild(blur);
		elementToWrap.parentNode.insertBefore(wrapper, elementToWrap);
		wrapper.appendChild(elementToWrap);
	}
}

document.addEventListener("DOMContentLoaded", () => new FigureGlowLightbox());
