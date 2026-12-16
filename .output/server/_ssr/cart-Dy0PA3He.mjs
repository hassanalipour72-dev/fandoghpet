import { S as toman } from "./format-DeqFFlzV.mjs";
import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as dynamicPrice, d as useShop, o as quote, t as OPEN_SHOP } from "./types-Db_wJdnW.mjs";
import { t as Trash2 } from "../_libs/lucide-react.mjs";
import { c as useCartView, i as Shell, l as useMember, o as buttonClass, r as Qty } from "./shell-Du37bidB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-Dy0PA3He.js
var import_jsx_runtime = require_jsx_runtime();
function CartPage() {
	const view = useCartView();
	const ready = useShop((state) => state.ready);
	const lines = view.flatMap((line) => line.product && line.purchasable > 0 ? [{
		product: line.product,
		qty: line.purchasable,
		size: line.size
	}] : []);
	const rules = useShop((state) => state.priceRules) ?? [];
	const member = useMember();
	const priced = quote({
		lines,
		coupon: null,
		tierMin: 0,
		pointsBalance: 0,
		usePoints: false,
		rules,
		member: Boolean(member)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl",
			children: "سبد"
		}),
		!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-muted",
			children: "سبد را می‌آورم…"
		}) : null,
		ready && view.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 rounded-3xl border border-line bg-surface p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "سبد خالی است." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				search: OPEN_SHOP,
				className: `${buttonClass("primary")} mt-5`,
				children: "برو فروشگاه"
			})]
		}) : null,
		view.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid items-start gap-6 lg:grid-cols-[1fr_300px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-3",
				children: view.map((line) => {
					const sale = line.product ? dynamicPrice(line.product, line.size, rules, {
						qty: line.qty,
						member: Boolean(member)
					}) : null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3 rounded-3xl border border-line bg-surface p-3",
						children: [line.product ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: line.product.image,
							alt: "",
							loading: "lazy",
							decoding: "async",
							className: "h-24 w-24 shrink-0 rounded-2xl object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 w-24 shrink-0 rounded-2xl bg-line" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold",
									children: line.product?.name ?? "این کالا برداشته شده"
								}),
								line.size ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: line.size
								}) : null,
								sale && line.purchasable > 0 && sale.price > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm tabular-nums text-muted",
									children: toman(sale.price)
								}) : line.product && line.purchasable > 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-plum",
									children: "الان نمی‌شود سفارش داد"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex items-center justify-between gap-2",
									children: [line.product && line.product.stock > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Qty, {
										value: Math.min(line.qty, line.product.stock),
										max: line.product.stock,
										onChange: (next) => useShop.getState().setQty(line.productId, next, line.size)
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "grid h-11 w-11 place-items-center rounded-full border border-line",
										"aria-label": "حذف از سبد",
										onClick: () => useShop.getState().setQty(line.productId, 0, line.size),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
									})]
								})
							]
						})]
					}, `${line.productId}-${line.size}`);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "rounded-3xl border border-line bg-surface p-5 lg:sticky lg:top-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						label: "کالاها",
						value: toman(priced.subtotal)
					}),
					priced.tierOff > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						label: "تخفیف بهداشت",
						value: `− ${toman(priced.tierOff)}`
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						label: "ارسال",
						value: priced.freeShip ? "رایگان" : toman(priced.shipping)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center justify-between border-t border-line pt-3 font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جمع" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: toman(priced.total)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "کد تخفیف را در تسویه وارد می‌کنی."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/checkout",
						search: { order: "" },
						className: `${buttonClass("primary")} mt-4 w-full`,
						children: "برو به تسویه"
					})
				]
			})]
		}) : null
	] });
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 py-1 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular-nums",
			children: value
		})]
	});
}
//#endregion
export { CartPage as component };
