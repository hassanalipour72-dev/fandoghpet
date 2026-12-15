//#region node_modules/.nitro/vite/services/ssr/assets/format-BIN4PSO8.js
var FA = "۰۱۲۳۴۵۶۷۸۹";
var AR = "٠١٢٣٤٥٦٧٨٩";
function toAsciiDigits(input) {
	return input.replace(/[۰-۹]/g, (digit) => String(FA.indexOf(digit))).replace(/[٠-٩]/g, (digit) => String(AR.indexOf(digit)));
}
function faDigits(input) {
	return input.replace(/\d/g, (digit) => FA[Number(digit)] ?? digit);
}
function num(value) {
	return new Intl.NumberFormat("fa-IR").format(value);
}
function toman(value) {
	return `${num(value)} تومان`;
}
function offeredSizes(product) {
	const off = new Set(product.inactiveSizes ?? []);
	return (product.sizes ?? []).filter((label) => label && !off.has(label));
}
function sizePrice(product, size = "") {
	if (size && product.sizePrices && Object.prototype.hasOwnProperty.call(product.sizePrices, size)) {
		const value = product.sizePrices[size];
		if (typeof value === "number" && Number.isFinite(value)) return value;
	}
	return product.price;
}
function weightLabel(amount, unit) {
	const raw = toAsciiDigits(amount).trim().replace(",", ".").replace(/[^\d.]/g, "");
	if (unit === "bulk") {
		if (!raw || Number(raw) <= 0) return "فله";
		return `فله ${faDigits(raw.replace(/\.0+$/, "").replace(".", "٫"))} کیلو`;
	}
	if (!raw || Number(raw) <= 0) return "";
	const pretty = faDigits(raw.replace(/\.0+$/, "").replace(".", "٫"));
	return unit === "kg" ? `${pretty} کیلو` : `${pretty} گرم`;
}
function parseMoney(input) {
	const digits = toAsciiDigits(input).replace(/[^\d]/g, "");
	if (!digits) return 0;
	return Number(digits);
}
function normalizePhone(input) {
	let digits = toAsciiDigits(input).replace(/\D/g, "");
	if (digits.startsWith("0098")) digits = `0${digits.slice(4)}`;
	else if (digits.startsWith("98") && digits.length >= 12) digits = `0${digits.slice(2)}`;
	else if (digits.startsWith("9") && digits.length === 10) digits = `0${digits}`;
	return digits;
}
function validMobile(input) {
	return /^09\d{9}$/.test(normalizePhone(input));
}
function personName(input) {
	const name = input?.trim() ?? "";
	if (!name || name === "مشتری") return "";
	const parts = name.split(/\s+/);
	if (parts.length < 2 || parts.some((part) => part.length < 2)) return "";
	return name;
}
function formatPhone(input) {
	const digits = normalizePhone(input);
	if (digits.length !== 11) return faDigits(input);
	return faDigits(`${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`);
}
function addressText(item) {
	return [
		item.province,
		item.city,
		item.line,
		item.mainStreet ? `خیابان ${item.mainStreet}` : "",
		item.sideStreet ? `خیابان فرعی ${item.sideStreet}` : "",
		item.plaque ? `پلاک ${item.plaque}` : "",
		item.floor ? `طبقه ${item.floor}` : "",
		item.unit ? `واحد ${item.unit}` : "",
		item.postal ? `کد پستی ${item.postal}` : ""
	].map((part) => part?.trim()).filter(Boolean).join("، ");
}
function when(iso) {
	return new Intl.DateTimeFormat("fa-IR", {
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	}).format(new Date(iso));
}
function speciesLabel(species) {
	if (species === "dog") return "سگ";
	if (species === "cat") return "گربه";
	return "سگ و گربه";
}
var CATEGORIES = [
	{
		id: "food",
		label: "غذا"
	},
	{
		id: "vet",
		label: "درمانی"
	},
	{
		id: "treat",
		label: "تشویقی"
	},
	{
		id: "toy",
		label: "بازی"
	},
	{
		id: "care",
		label: "بهداشت"
	},
	{
		id: "home",
		label: "خانه و استراحت"
	},
	{
		id: "walk",
		label: "قلاده و بند"
	}
];
function categoryLabel(category, extra = []) {
	return [...CATEGORIES, ...extra].find((item) => item.id === category)?.label ?? category;
}
function wordCount(text) {
	const trimmed = text.trim();
	if (!trimmed) return 0;
	return trimmed.split(/\s+/).length;
}
var STATUS_LABEL = {
	new: "ثبت شد",
	preparing: "آماده‌سازی",
	shipped: "در راه",
	delivered: "تحویل شد",
	cancelled: "لغو"
};
var STATUS_ORDER = [
	"new",
	"preparing",
	"shipped",
	"delivered",
	"cancelled"
];
var PAY_LABEL = { online: "پرداخت آنلاین" };
//#endregion
export { validMobile as _, addressText as a, wordCount as b, formatPhone as c, offeredSizes as d, parseMoney as f, toman as g, speciesLabel as h, STATUS_ORDER as i, normalizePhone as l, sizePrice as m, PAY_LABEL as n, categoryLabel as o, personName as p, STATUS_LABEL as r, faDigits as s, CATEGORIES as t, num as u, weightLabel as v, when as y };
