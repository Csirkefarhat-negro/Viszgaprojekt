const scenes = [...document.querySelectorAll(".hero-scene")];
const indicators = [...document.querySelectorAll(".scene-indicator span")];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const footerDateTime = document.querySelector("#footer-datetime");

if (footerDateTime) {
	const dateTimeFormat = new Intl.DateTimeFormat("hu-HU", { dateStyle: "long", timeStyle: "short" });
	const updateFooterDateTime = () => {
		const now = new Date();
		footerDateTime.dateTime = now.toISOString();
		footerDateTime.textContent = dateTimeFormat.format(now);
	};

	updateFooterDateTime();
	window.setInterval(updateFooterDateTime, 60_000);
}

if (scenes.length > 1 && !prefersReducedMotion.matches) {
	let activeScene = 0;

	window.setInterval(() => {
		scenes[activeScene].classList.remove("is-active");
		indicators[activeScene]?.classList.remove("is-active");
		activeScene = (activeScene + 1) % scenes.length;
		scenes[activeScene].classList.add("is-active");
		indicators[activeScene]?.classList.add("is-active");
	}, 8000);
}

const energyCalculator = document.querySelector("#energy-calculator");

if (energyCalculator) {
	const monthlyUsage = document.querySelector("#monthly-usage");
	const solarCapacity = document.querySelector("#solar-capacity");
	const acPower = document.querySelector("#ac-power");
	const acHours = document.querySelector("#ac-hours");
	const numberFormat = new Intl.NumberFormat("hu-HU", { maximumFractionDigits: 0 });
	const readNumber = (input) => {
		const value = Number(input.value.trim().replace(",", "."));
		return Number.isFinite(value) && value > 0 ? value : 0;
	};

	const updateEstimate = () => {
		const annualUsage = readNumber(monthlyUsage) * 12;
		const solarProduction = readNumber(solarCapacity) * 1100;
		const annualAcUsage = readNumber(acPower) * readNumber(acHours) * 120;
		const solarRatio = annualUsage > 0 ? (solarProduction / annualUsage) * 100 : 0;

		document.querySelector("#annual-usage").textContent = numberFormat.format(annualUsage);
		document.querySelector("#solar-production").textContent = numberFormat.format(solarProduction);
		document.querySelector("#annual-ac").textContent = numberFormat.format(annualAcUsage);
		document.querySelector("#solar-ratio").textContent = numberFormat.format(solarRatio);
	};

	energyCalculator.addEventListener("input", updateEstimate);
	energyCalculator.addEventListener("submit", (event) => {
		event.preventDefault();
		updateEstimate();
	});
	updateEstimate();
}
