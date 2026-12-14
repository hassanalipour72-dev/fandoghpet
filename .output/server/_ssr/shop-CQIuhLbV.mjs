import { t as CATEGORIES } from "./format-B8vmvxiQ.mjs";
import { S as useNavigate, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as useShop } from "./store-DJ6S_TjT.mjs";
import { a as Shell, d as useProducts } from "./shell-Dxov7Ot8.mjs";
import { r as Route$2 } from "./router-VCxicUVm.mjs";
import { t as ProductCard } from "./product-card-DIlak677.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-CQIuhLbV.js
var import_jsx_runtime = require_jsx_runtime();
function ShopPage() {
	const search = Route$2.useSearch();
	const navigate = useNavigate({ from: "/shop" });
	const extra = useShop((state) => state.categories);
	const hidden = useShop((state) => state.hiddenCategories);
	const inactive = useShop((state) => state.inactiveCategories) ?? [];
	const categories = [...CATEGORIES, ...extra.filter((item) => search.species === "all" || !item.species || item.species === "both" || item.species === search.species)].filter((category) => !hidden.includes(category.id) && !inactive.includes(category.id));
	const products = useProducts().filter((product) => {
		if (!product.active) return false;
		if (inactive.includes(product.category)) return false;
		if (search.species !== "all" && product.species !== search.species && product.species !== "both") return false;
		if (search.cat !== "all" && product.category !== search.cat) return false;
		if (search.brand === "josera" && !product.id.startsWith("josera")) return false;
		if (search.brand === "royal" && !product.id.startsWith("rc-")) return false;
		if (search.brand === "nulo" && !product.id.startsWith("nulo-")) return false;
		if (search.q && !`${product.name} ${product.blurb}`.includes(search.q.trim())) return false;
		return true;
	});
	function update(patch) {
		navigate({
			search: {
				...search,
				...patch
			},
			replace: true
		});
	}
	const title = search.species === "dog" ? "کالاهای سگ" : search.species === "cat" ? "کالاهای گربه" : "همه کالاها";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "روی به‌اضافه بزن؛ لازم نیست اول وارد صفحه کالا شوی."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "chip-row mt-4 flex gap-2 overflow-x-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.species === "all",
					onClick: () => update({ species: "all" }),
					children: "همه"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.species === "dog",
					onClick: () => update({ species: "dog" }),
					children: "سگ"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.species === "cat",
					onClick: () => update({ species: "cat" }),
					children: "گربه"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-1 w-px shrink-0 bg-line" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.cat === "all",
					onClick: () => update({ cat: "all" }),
					children: "همه دسته‌ها"
				}),
				categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.cat === category.id,
					onClick: () => update({ cat: category.id }),
					children: category.label
				}, category.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-1 w-px shrink-0 bg-line" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.brand === "all",
					onClick: () => update({ brand: "all" }),
					children: "همه برندها"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.brand === "josera",
					onClick: () => update({ brand: "josera" }),
					children: "جوسرا"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.brand === "royal",
					onClick: () => update({ brand: "royal" }),
					children: "رویال کنین"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.brand === "nulo",
					onClick: () => update({ brand: "nulo" }),
					children: "نولو شید"
				})
			]
		}),
		products.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-10 rounded-3xl border border-line bg-surface p-8 text-center text-muted",
			children: "چیزی با این مشخصات پیدا نشد."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4",
			children: products.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.id))
		})
	] });
}
function Filter({ on, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: `h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${on ? "bg-primary text-primary-ink" : "border border-line bg-surface text-ink"}`,
		children
	});
}
//#endregion
export { ShopPage as component };
