import { i as __toESM } from "../_runtime.mjs";
import { _ as speciesLabel, f as num, p as offeredSizes, v as toman } from "./format-B45kB4Xm.mjs";
import { Z as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as useShop, r as dynamicPrice } from "./store-6NyeT3jP.mjs";
import { u as useMember } from "./shell-Bo3LIXUN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-card-DBVB-3o_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product }) {
	const soldOut = product.stock <= 0;
	const sizes = offeredSizes(product);
	const [size, setSize] = (0, import_react.useState)(sizes[0] ?? "");
	const rules = useShop((state) => state.priceRules) ?? [];
	const member = useMember();
	const sale = dynamicPrice(product, size, rules, {
		qty: 1,
		member: Boolean(member)
	});
	if (!product.active) return null;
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex items-end justify-between gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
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
				})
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
