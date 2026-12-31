(() => {
	const graphs = document.querySelectorAll("svg.git-contrib");
	if (graphs.length === 0) return;

	graphs.forEach((svg, graphIndex) => {
		const days = Array.from(svg.querySelectorAll("rect[tabindex]"));
		if (days.length === 0) return;

		const labelId = svg.getAttribute("aria-labelledby");
		const tooltip = document.createElement("div");
		tooltip.className = "git-contrib-tooltip";
		tooltip.id = labelId ? labelId.replace(/-title$/, "-tooltip") : `git-contrib-tooltip-${graphIndex + 1}`;
		tooltip.setAttribute("role", "tooltip");
		tooltip.hidden = true;
		document.body.appendChild(tooltip);

		let currentIndex = days.findIndex((day) => day.tabIndex === 0);
		if (currentIndex < 0) currentIndex = 0;

		const setRovingTabindex = (index) => {
			currentIndex = index;
			days.forEach((day, dayIndex) => {
				day.tabIndex = dayIndex === index ? 0 : -1;
			});
		};

		const position = (rect) => {
			const rectBox = rect.getBoundingClientRect();
			const tooltipBox = tooltip.getBoundingClientRect();
			const margin = 8;
			let left = rectBox.left + rectBox.width / 2 - tooltipBox.width / 2;
			left = Math.max(margin, Math.min(left, window.innerWidth - tooltipBox.width - margin));
			let top = rectBox.top - tooltipBox.height - margin;
			if (top < margin) top = rectBox.bottom + margin;
			tooltip.style.left = `${left}px`;
			tooltip.style.top = `${top}px`;
		};

		const show = (rect) => {
			tooltip.textContent = rect.getAttribute("aria-label") ?? "";
			tooltip.hidden = false;
			position(rect);
		};

		const hide = () => {
			tooltip.hidden = true;
		};

		days.forEach((day) => {
			day.setAttribute("aria-describedby", tooltip.id);
			day.addEventListener("pointerenter", () => show(day));
			day.addEventListener("pointerleave", hide);
		});

		setRovingTabindex(currentIndex);

		svg.addEventListener("focusin", (event) => {
			const rect = event.target.closest("rect[tabindex]");
			if (!rect || !days.includes(rect)) return;
			setRovingTabindex(days.indexOf(rect));
			show(rect);
		});

		svg.addEventListener("focusout", hide);
		svg.addEventListener("keydown", (event) => {
			const rect = event.target.closest("rect[tabindex]");
			if (!rect || !days.includes(rect)) return;

			const index = days.indexOf(rect);
			const row = index % 7;
			const column = Math.floor(index / 7);
			let nextIndex = null;

			switch (event.key) {
				case "ArrowUp":
					if (row > 0) nextIndex = index - 1;
					break;
				case "ArrowDown":
					if (row < 6 && index + 1 < days.length) nextIndex = index + 1;
					break;
				case "ArrowLeft":
					if (column > 0) nextIndex = index - 7;
					break;
				case "ArrowRight":
					if (index + 7 < days.length) nextIndex = index + 7;
					break;
				case "Home":
					nextIndex = 0;
					break;
				case "End":
					nextIndex = days.length - 1;
					break;
				case "Escape":
					hide();
					return;
				default:
					return;
			}

			if (nextIndex === null) return;
			event.preventDefault();
			setRovingTabindex(nextIndex);
			days[nextIndex].focus();
		});

		window.addEventListener("scroll", hide, true);
		window.addEventListener("resize", hide);
	});
})();
