import { i as __toESM } from "../_runtime.mjs";
import { n as CATEGORIES, s as brandPrefix, u as forSale } from "./format-DeqFFlzV.mjs";
import { S as useNavigate, Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as useShop } from "./types-C_KWq3PS.mjs";
import { i as Shell, s as fieldClass, u as useProducts } from "./shell-CwnZscTW.mjs";
import { r as Route$2 } from "./router-B3ujUDyb.mjs";
import { t as ProductCard } from "./product-card-CakJtGXC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-kBrTPtZI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ShopPage() {
	const search = Route$2.useSearch();
	const navigate = useNavigate({ from: "/shop" });
	const extra = useShop((state) => state.categories);
	const hidden = useShop((state) => state.hiddenCategories);
	const inactive = useShop((state) => state.inactiveCategories) ?? [];
	const categories = [...CATEGORIES, ...extra.filter((item) => search.species === "all" || !item.species || item.species === "both" || item.species === search.species)].filter((category) => !hidden.includes(category.id) && !inactive.includes(category.id));
	const products = useProducts().filter((product) => {
		if (!forSale(product)) return false;
		if (inactive.includes(product.category)) return false;
		if (search.species !== "all" && product.species !== search.species && product.species !== "both") return false;
		if (search.cat !== "all" && product.category !== search.cat) return false;
		if (search.brand !== "all" && !product.id.startsWith(brandPrefix(search.brand))) return false;
		if (search.q && !`${product.name} ${product.blurb}`.toLowerCase().includes(search.q.trim().toLowerCase())) return false;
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
	const extraOn = search.cat !== "all" || search.brand !== "all";
	const [more, setMore] = (0, import_react.useState)(extraOn);
	const [view, setView] = (0, import_react.useState)("grid");
	const extraCount = (search.cat !== "all" ? 1 : 0) + (search.brand !== "all" ? 1 : 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-4 block",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "جستجوی کالا"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: fieldClass,
				value: search.q,
				placeholder: "جستجوی کالا",
				enterKeyHint: "search",
				onChange: (event) => update({ q: event.target.value.slice(0, 40) })
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 mt-4 flex flex-wrap gap-2",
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: more || extraOn,
					onClick: () => setMore((open) => !open),
					children: more ? "بستن فیلترها" : extraCount ? `فیلتر بیشتر (${extraCount})` : "فیلتر بیشتر"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: view === "grid",
					onClick: () => setView("grid"),
					children: "مربعی"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: view === "photo",
					onClick: () => setView("photo"),
					children: "لیست با عکس"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: view === "plain",
					onClick: () => setView("plain"),
					children: "بدون عکس"
				})
			]
		}),
		more ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 mt-3 grid gap-3 rounded-3xl border border-line bg-surface p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs text-muted",
				children: "دسته"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.cat === "all",
					onClick: () => update({ cat: "all" }),
					children: "همه دسته‌ها"
				}), categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: search.cat === category.id,
					onClick: () => update({ cat: category.id }),
					children: category.label
				}, category.id))]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs text-muted",
				children: "برند"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "shayer",
						onClick: () => update({ brand: "shayer" }),
						children: "شایر"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "pablo",
						onClick: () => update({ brand: "pablo" }),
						children: "پابلو"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "gourmet",
						onClick: () => update({ brand: "gourmet" }),
						children: "گورمت"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "winston",
						onClick: () => update({ brand: "winston" }),
						children: "وینستون"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "wanpy",
						onClick: () => update({ brand: "wanpy" }),
						children: "ونپی"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "persa",
						onClick: () => update({ brand: "persa" }),
						children: "پرسا"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "reflex",
						onClick: () => update({ brand: "reflex" }),
						children: "رفلکس"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "whiskas",
						onClick: () => update({ brand: "whiskas" }),
						children: "ویسکاس"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "petopia",
						onClick: () => update({ brand: "petopia" }),
						children: "پتوپیا"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "catmat",
						onClick: () => update({ brand: "catmat" }),
						children: "کت مت"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: search.brand === "meocat",
						onClick: () => update({ brand: "meocat" }),
						children: "میوکت"
					})
				]
			})] })]
		}) : null,
		products.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-10 rounded-3xl border border-line bg-surface p-8 text-center text-muted",
			children: search.q || search.cat !== "all" || search.brand !== "all" || search.species !== "all" ? "با این فیلتر کالایی نیست." : "فعلاً کالایی روی ویترین نیست."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: view === "grid" ? "mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4" : "mt-6 grid gap-3",
			children: products.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, {
				product,
				layout: view
			}, product.id))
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
