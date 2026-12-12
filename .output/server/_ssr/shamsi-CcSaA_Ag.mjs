//#region node_modules/.nitro/vite/services/ssr/assets/shamsi-CcSaA_Ag.js
var MONTHS = [
	"فروردین",
	"اردیبهشت",
	"خرداد",
	"تیر",
	"مرداد",
	"شهریور",
	"مهر",
	"آبان",
	"آذر",
	"دی",
	"بهمن",
	"اسفند"
];
function div(a, b) {
	return Math.trunc(a / b);
}
function toShamsi(gy, gm, gd) {
	const gDay = [
		0,
		31,
		59,
		90,
		120,
		151,
		181,
		212,
		243,
		273,
		304,
		334
	][gm - 1] + gd;
	const gy2 = gm > 2 ? gy + 1 : gy;
	let days = 355666 + 365 * gy + div(gy2 + 3, 4) - div(gy2 + 99, 100) + div(gy2 + 399, 400) + gDay;
	let jy = -1595 + 33 * div(days, 12053);
	days %= 12053;
	jy += 4 * div(days, 1461);
	days %= 1461;
	if (days > 365) {
		jy += div(days - 1, 365);
		days = (days - 1) % 365;
	}
	if (days < 186) return {
		y: jy,
		m: 1 + div(days, 31),
		d: 1 + days % 31
	};
	return {
		y: jy,
		m: 7 + div(days - 186, 30),
		d: 1 + (days - 186) % 30
	};
}
function isShamsiLeap(year) {
	return [
		1,
		5,
		9,
		13,
		17,
		22,
		26,
		30
	].includes(year % 33);
}
function daysInShamsiMonth(year, month) {
	if (month <= 6) return 31;
	if (month <= 11) return 30;
	return isShamsiLeap(year) ? 30 : 29;
}
function shamsiMonths() {
	return MONTHS;
}
function parseShamsi(value) {
	const text = value.trim();
	const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
	if (iso) {
		const next = toShamsi(Number(iso[1]), Number(iso[2]), Number(iso[3]));
		return {
			y: String(next.y),
			m: String(next.m),
			d: String(next.d)
		};
	}
	const shamsi = text.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/);
	if (shamsi) return {
		y: shamsi[1],
		m: String(Number(shamsi[2])),
		d: String(Number(shamsi[3]))
	};
	return {
		y: "",
		m: "",
		d: ""
	};
}
function formatShamsi(year, month, day) {
	if (!year || !month || !day) return "";
	return `${year}/${month.padStart(2, "0")}/${day.padStart(2, "0")}`;
}
function showShamsi(value) {
	if (!value) return "";
	const parsed = parseShamsi(value);
	return formatShamsi(parsed.y, parsed.m, parsed.d) || value;
}
//#endregion
export { showShamsi as a, shamsiMonths as i, formatShamsi as n, parseShamsi as r, daysInShamsiMonth as t };
