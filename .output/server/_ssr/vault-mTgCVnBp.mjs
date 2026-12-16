import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/vault-mTgCVnBp.js
function asFile(input) {
	const record = input && typeof input === "object" ? input : {};
	const list = (value) => Array.isArray(value) ? value : [];
	return {
		overrides: record.overrides && typeof record.overrides === "object" ? record.overrides : {},
		extras: list(record.extras),
		hidden: list(record.hidden).map(String),
		cart: list(record.cart),
		memberId: typeof record.memberId === "string" ? record.memberId : null,
		members: list(record.members),
		orders: list(record.orders),
		coupons: list(record.coupons),
		categories: list(record.categories),
		hiddenCategories: list(record.hiddenCategories).map(String),
		inactiveCategories: list(record.inactiveCategories).map(String),
		reviews: list(record.reviews),
		units: list(record.units).map((item) => String(item).trim()).filter(Boolean),
		priceRules: asRules(record.priceRules)
	};
}
function asRules(value) {
	if (!Array.isArray(value)) return [];
	return value.flatMap((item) => {
		if (!item || typeof item !== "object") return [];
		const row = item;
		if (typeof row.id !== "string" || typeof row.name !== "string") return [];
		const scope = row.scope === "category" || row.scope === "species" || row.scope === "product" ? row.scope : "all";
		const when = row.when === "qty" || row.when === "member" || row.when === "stock" ? row.when : "always";
		const day = (input) => /^\d{4}-\d{2}-\d{2}$/.test(String(input ?? "")) ? String(input) : "";
		return [{
			id: row.id,
			name: row.name.slice(0, 40),
			active: row.active !== false,
			kind: row.kind === "fixed" ? "fixed" : "percent",
			value: Number(row.value) || 0,
			scope,
			category: String(row.category ?? ""),
			species: row.species === "cat" || row.species === "both" ? row.species : "dog",
			productId: String(row.productId ?? ""),
			when,
			minQty: Number(row.minQty) || 2,
			maxStock: Number(row.maxStock) || 1,
			start: day(row.start),
			end: day(row.end)
		}];
	});
}
var loadProductMeta_createServerFn_handler = createServerRpc({
	id: "f361e14582f589aadfacae985fd10035d592afdac10ee5247332c0027333bc63",
	name: "loadProductMeta",
	filename: "src/lib/shop/vault.ts"
}, (opts) => loadProductMeta.__executeServer(opts));
var loadProductMeta = createServerFn({ method: "GET" }).validator((input) => typeof input === "string" ? input.slice(0, 80) : "").handler(loadProductMeta_createServerFn_handler, async ({ data }) => {
	const { readShopFile } = await import("./vault.server-DOqJwRfI.mjs");
	const { mergeProducts } = await import("./catalog-BHJBH-MZ.mjs").then((n) => n.i).then((n) => n.i);
	const { forSale } = await import("./format-CIWVtMED.mjs").then((n) => n.f);
	const file = await readShopFile();
	const product = mergeProducts(file?.overrides ?? {}, file?.extras ?? [], file?.hidden ?? []).find((item) => item.id === data && forSale(item));
	if (!product) return null;
	return {
		id: product.id,
		name: product.name,
		blurb: product.blurb.slice(0, 160),
		price: product.price,
		image: product.image,
		stock: product.stock
	};
});
var loadShop_createServerFn_handler = createServerRpc({
	id: "33ea5b6ce84441132d7124960934da453becb4b543e1398d04095b6f47922510",
	name: "loadShop",
	filename: "src/lib/shop/vault.ts"
}, (opts) => loadShop.__executeServer(opts));
var loadShop = createServerFn({ method: "GET" }).handler(loadShop_createServerFn_handler, async () => {
	const { readShopFile } = await import("./vault.server-DOqJwRfI.mjs");
	return { shop: await readShopFile() };
});
var saveShop_createServerFn_handler = createServerRpc({
	id: "c4db432f6daa1e9f2729e623e80ef82a2a8d0c11f96861c2f72534309de041fe",
	name: "saveShop",
	filename: "src/lib/shop/vault.ts"
}, (opts) => saveShop.__executeServer(opts));
var saveShop = createServerFn({ method: "POST" }).validator((input) => asFile(input)).handler(saveShop_createServerFn_handler, async ({ data }) => {
	const { writeShopFile } = await import("./vault.server-DOqJwRfI.mjs");
	await writeShopFile(data);
	return { ok: true };
});
//#endregion
export { loadProductMeta_createServerFn_handler, loadShop_createServerFn_handler, saveShop_createServerFn_handler };
