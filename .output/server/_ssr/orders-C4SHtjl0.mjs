import { g as toman, n as PAY_LABEL, r as STATUS_LABEL, u as num, y as when } from "./format-BIN4PSO8.mjs";
import { S as useNavigate, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as useShop } from "./store-sp-cw_2j.mjs";
import { a as Shell, r as OPEN_SHOP, s as buttonClass } from "./shell-8laS4EMj.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders-C4SHtjl0.js
var import_jsx_runtime = require_jsx_runtime();
function OrdersPage() {
	const ready = useShop((state) => state.ready);
	const orders = useShop((state) => state.orders).filter((order) => order.mine);
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl",
			children: "سفارش‌های من"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "وضعیت را از همین‌جا ببین. اگر خواستی، همان کالاها را دوباره بریز توی سبد."
		}),
		!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-muted",
			children: "در حال آوردن سفارش‌ها…"
		}) : null,
		ready && orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 rounded-3xl border border-line bg-surface p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "هنوز سفارشی به نام تو ثبت نشده." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				search: OPEN_SHOP,
				className: `${buttonClass("primary")} mt-5`,
				children: "شروع خرید"
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-6 grid gap-3",
			children: orders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-3xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: STATUS_LABEL[order.status]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "ltr",
							className: "text-sm text-muted",
							children: order.id
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							when(order.createdAt),
							" · ",
							PAY_LABEL[order.pay]
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 grid gap-2",
						children: order.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.image,
								alt: "",
								loading: "lazy",
								decoding: "async",
								className: "h-12 w-12 rounded-xl object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1 text-sm",
								children: [
									item.name,
									item.size ? `، ${item.size}` : "",
									" × ",
									num(item.qty)
								]
							})]
						}, `${item.productId}-${item.size ?? ""}`))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold tabular-nums",
							children: toman(order.total)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: buttonClass("ghost"),
							onClick: () => {
								const store = useShop.getState();
								let added = 0;
								for (const item of order.items) if (store.addToCart(item.productId, item.qty, item.size)) added += 1;
								if (!added) {
									toast("الان موجود نیست");
									return;
								}
								toast("هر چه موجود بود برگشت به سبد");
								navigate({ to: "/cart" });
							},
							children: "خرید دوباره"
						})]
					})
				]
			}, order.id))
		})
	] });
}
//#endregion
export { OrdersPage as component };
