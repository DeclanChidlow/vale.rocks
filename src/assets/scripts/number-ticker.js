const initNumberTickers = () => {
	if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

	const numbers = document.querySelectorAll(".number");
	if (!numbers.length) return;

	const animateOdometer = (el) => {
		const text = el.textContent.trim();
		if (!/\d/.test(text)) return;

		const srText = document.createElement("span");
		srText.className = "sr-only";
		srText.textContent = text;

		const visual = document.createElement("span");
		visual.setAttribute("aria-hidden", "true");

		const reels = [];

		for (const char of text) {
			if (/\d/.test(char)) {
				const target = Number(char);
				const digit = document.createElement("span");
				digit.className = "digit";

				const reel = document.createElement("span");

				// Digits only ever travel from 0 up to their target.
				for (let i = 0; i <= target; i++) {
					const value = document.createElement("span");
					value.textContent = i;
					reel.append(value);
				}

				digit.append(reel);
				visual.append(digit);

				if (target > 0) reels.push({ reel, target });
			} else {
				const staticChar = document.createElement("span");
				staticChar.className = "static-char";
				staticChar.textContent = char;
				visual.append(staticChar);
			}
		}

		el.replaceChildren(srText, visual);

		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				for (const { reel, target } of reels) {
					reel.style.transform = `translateY(-${target * 1.2}em)`;
				}
			});
		});
	};

	const observer = new IntersectionObserver(
		(entries, obs) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;

				animateOdometer(entry.target);
				obs.unobserve(entry.target);
			}
		},
		{ threshold: 0.5 },
	);

	numbers.forEach((el) => observer.observe(el));
};

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initNumberTickers);
} else {
	initNumberTickers();
}
