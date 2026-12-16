//#region node_modules/.nitro/vite/services/ssr/assets/format-D3D5AQ8k.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var format_exports = /* @__PURE__ */ __exportAll({
	BASE_UNITS: () => BASE_UNITS,
	CATEGORIES: () => CATEGORIES,
	PAY_LABEL: () => PAY_LABEL,
	STATUS_LABEL: () => STATUS_LABEL,
	STATUS_ORDER: () => STATUS_ORDER,
	addressText: () => addressText,
	brandPrefix: () => brandPrefix,
	categoryLabel: () => categoryLabel,
	faDigits: () => faDigits,
	forSale: () => forSale,
	formatPhone: () => formatPhone,
	measureLabel: () => measureLabel,
	normalizePhone: () => normalizePhone,
	num: () => num,
	offeredSizes: () => offeredSizes,
	parseMoney: () => parseMoney,
	personName: () => personName,
	pricedSizes: () => pricedSizes,
	sizePrice: () => sizePrice,
	speciesLabel: () => speciesLabel,
	toAsciiDigits: () => toAsciiDigits,
	toman: () => toman,
	validMobile: () => validMobile,
	when: () => when,
	wordCount: () => wordCount
});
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
function pricedSizes(product) {
	const prices = product.sizePrices ?? {};
	return offeredSizes(product).filter((label) => typeof prices[label] === "number" && Number.isFinite(prices[label]));
}
function forSale(product) {
	if (!product.active) return false;
	if ((product.sizes?.length ?? 0) > 0) return pricedSizes(product).length > 0;
	return true;
}
function sizePrice(product, size = "") {
	if (size && product.sizePrices && Object.prototype.hasOwnProperty.call(product.sizePrices, size)) {
		const value = product.sizePrices[size];
		if (typeof value === "number" && Number.isFinite(value)) return value;
	}
	return product.price;
}
var BASE_UNITS = [
	"قوطی",
	"عدد",
	"بسته",
	"جعبه",
	"کیلوگرم",
	"گرم"
];
function brandPrefix(brand) {
	if (brand === "royal") return "rc-";
	if (brand === "josera") return "josera";
	return `${brand}-`;
}
function measureLabel(amount, unit) {
	const name = unit.trim();
	const raw = toAsciiDigits(amount).trim().replace(",", ".").replace(/[^\d.]/g, "");
	if (!name || !raw || Number(raw) <= 0) return "";
	return `${faDigits(raw.replace(/\.0+$/, "").replace(".", "٫"))} ${name}`;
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
var PAY_LABEL = { online: "کارت‌به‌کارت" };
//#endregion
export { validMobile as C, __exportAll as E, toman as S, wordCount as T, parseMoney as _, STATUS_ORDER as a, sizePrice as b, categoryLabel as c, formatPhone as d, format_exports as f, offeredSizes as g, num as h, STATUS_LABEL as i, faDigits as l, normalizePhone as m, CATEGORIES as n, addressText as o, measureLabel as p, PAY_LABEL as r, brandPrefix as s, BASE_UNITS as t, forSale as u, personName as v, when as w, speciesLabel as x, pricedSizes as y };
