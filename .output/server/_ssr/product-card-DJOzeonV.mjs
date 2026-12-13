import { m as toman, p as speciesLabel, u as num } from "./format-i80UpZuF.mjs";
import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as useShop } from "./store-Bzk7uykT.mjs";
import { i as Plus } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-card-DJOzeonV.js
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product }) {
	const soldOut = product.stock <= 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "card-defer flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/product/$id",
				params: { id: product.id },
				className: "block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[3/4] overflow-hidden rounded-2xl bg-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: product.image,
							alt: product.name,
							width: 640,
							height: 860,
							loading: "lazy",
							decoding: "async",
							className: "h-full w-full object-contain"
						}), product.badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-3 right-3 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-ink",
							children: product.badge
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-muted",
						children: speciesLabel(product.species)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-1 line-clamp-2 text-base font-semibold leading-6",
						children: product.name
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-end justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "min-w-0 text-sm font-semibold leading-5 tabular-nums",
					children: [num(product.price), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block text-xs font-normal text-muted",
						children: "تومان"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": soldOut ? `${product.name} ناموجود` : `افزودن ${product.name} به سبد`,
					disabled: soldOut,
					className: "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-ink disabled:opacity-40",
					onClick: () => {
						const ok = useShop.getState().addToCart(product.id, 1);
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
	});
}
//#endregion
export { ProductCard as t };
