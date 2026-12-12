//#region node_modules/.nitro/vite/services/ssr/assets/catalog-nLs_rtrN.js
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
var catalog_exports = /* @__PURE__ */ __exportAll({
	CATALOG: () => CATALOG,
	SEED_COUPONS: () => SEED_COUPONS,
	SEED_MEMBERS: () => SEED_MEMBERS,
	mergeProducts: () => mergeProducts
});
var CATALOG = [];
var SEED_MEMBERS = [];
var SEED_COUPONS = [];
function mergeProducts(overrides, extras, hidden) {
	const hide = new Set(hidden);
	return [...CATALOG.filter((product) => !hide.has(product.id)).map((product) => ({
		...product,
		...overrides[product.id],
		id: product.id
	})), ...extras.filter((product) => !hide.has(product.id))];
}
//#endregion
export { mergeProducts as a, catalog_exports as i, SEED_COUPONS as n, __exportAll as o, SEED_MEMBERS as r, CATALOG as t };
