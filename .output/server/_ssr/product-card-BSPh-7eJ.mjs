import { i as __toESM } from "../_runtime.mjs";
import { S as toman, h as num, u as forSale, x as speciesLabel, y as pricedSizes } from "./format-DeqFFlzV.mjs";
import { Z as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as dynamicPrice, d as useShop } from "./types-Db_wJdnW.mjs";
import { i as Plus } from "../_libs/lucide-react.mjs";
import { l as useMember } from "./shell-7vxw68uB.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-card-BSPh-7eJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product, layout = "grid" }) {
	const soldOut = product.stock <= 0;
	const sizes = pricedSizes(product);
	const [size, setSize] = (0, import_react.useState)(sizes[0] ?? "");
	const rules = useShop((state) => state.priceRules) ?? [];
	const member = useMember();
	const sale = dynamicPrice(product, size, rules, {
		qty: 1,
		member: Boolean(member)
	});
	const row = layout !== "grid";
	if (!forSale(product)) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: row ? "flex gap-3 rounded-2xl border border-line bg-surface p-3" : "card-defer flex flex-col",
		children: [layout === "plain" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/product/$id",
			params: { id: product.id },
			className: row ? "shrink-0" : "block",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: row ? "relative h-20 w-20 overflow-hidden rounded-xl bg-white" : "relative aspect-[3/4] overflow-hidden rounded-2xl bg-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: product.image,
					alt: product.name,
					width: 640,
					height: 860,
					loading: "lazy",
					decoding: "async",
					className: "h-full w-full object-contain"
				}), product.badge && !row ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute top-3 right-3 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-ink",
					children: product.badge
				}) : null]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: row ? "flex min-w-0 flex-1 flex-col" : "",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/product/$id",
					params: { id: product.id },
					className: "block",
					children: [row ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-muted",
						children: speciesLabel(product.species)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: row ? "line-clamp-2 text-sm font-semibold leading-6" : "mt-1 line-clamp-2 text-base font-semibold leading-6",
						children: product.name
					})]
				}),
				sizes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-1.5",
					children: sizes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": item === size,
						className: `h-8 rounded-full border px-2.5 text-xs ${item === size ? "border-primary bg-primary text-primary-ink" : "border-line bg-white"}`,
						onClick: () => setSize(item),
						children: item
					}, item))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-end justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "min-w-0 text-sm font-semibold leading-5 tabular-nums",
						children: sale.price > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							num(sale.price),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block text-xs font-normal text-muted",
								children: "تومان"
							}),
							sale.price < sale.base ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block text-xs font-normal text-muted line-through",
								children: num(sale.base)
							}) : null
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-normal text-muted",
							children: "قیمت ثبت نشده"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": soldOut ? `${product.name} ناموجود` : `افزودن ${product.name} به سبد`,
						disabled: soldOut || sizes.length === 0,
						className: "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-ink disabled:opacity-40",
						onClick: () => {
							const ok = useShop.getState().addToCart(product.id, 1, size);
							toast(ok ? "رفت توی سبد" : "موجودی کافی نیست");
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-5" })
					})]
				}),
				soldOut ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-muted",
					children: "ناموجود"
				}) : product.stock <= 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-plum",
					children: [
						"فقط ",
						num(product.stock),
						" عدد مانده"
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-transparent",
					"aria-hidden": "true",
					children: toman(0)
				})
			]
		})]
	});
}
//#endregion
export { ProductCard as t };
