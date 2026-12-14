(() => {
	const styles = getComputedStyle(document.documentElement);
	const token = (name) => styles.getPropertyValue(name).trim();

	window.unicyclePalette = {
		tyre: "#2c3e50",
		tyreDark: "#1a252f", // Deliberately darker because the normal tyre doesn't have good road contrast.
		frame: token("--blue"),
		saddle: token("--indigo"),
		pedal: token("--red"),
		metalDark: token("--grey"),
		metalMid: token("--bright_grey"),
		metalLight: token("--white"),
		metalBright: token("--bright_white"),
		rider: token("--orange"),
		riderHead: token("--bright_orange"),
		riderAccent: token("--red"),
		ground: "#9ca3af",
		road: "#374151",
		roadLine: "#fbbf24",
		roadEdge: "#4b5563",
		green: token("--green"),
	};
})();
