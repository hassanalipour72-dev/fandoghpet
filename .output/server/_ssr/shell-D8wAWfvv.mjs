import { i as __toESM } from "../_runtime.mjs";
import { _ as personName, l as forSale, m as num, x as toman } from "./format-BTgYJyiz.mjs";
import { Z as require_react, m as useRouterState, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as mergeProducts } from "./catalog-DHQohHJo.mjs";
import { i as quote, l as useShop, u as useSmsSession } from "./store-CNhf4h7g.mjs";
import { a as Minus, i as Plus, n as Store, o as House, r as ShoppingBag, s as ClipboardList } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-D8wAWfvv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useProducts() {
	const ready = useShop((state) => state.ready);
	const overrides = useShop((state) => state.overrides);
	const extras = useShop((state) => state.extras);
	const hidden = useShop((state) => state.hidden);
	return (0, import_react.useMemo)(() => ready ? mergeProducts(overrides, extras, hidden) : mergeProducts({}, [], []), [
		ready,
		overrides,
		extras,
		hidden
	]);
}
function useMember() {
	const ready = useShop((state) => state.ready);
	const memberId = useShop((state) => state.memberId);
	const members = useShop((state) => state.members);
	if (!ready || !memberId) return null;
	return members.find((member) => member.id === memberId) ?? null;
}
function useCartView() {
	const ready = useShop((state) => state.ready);
	const cart = useShop((state) => state.cart);
	const products = useProducts();
	return (0, import_react.useMemo)(() => {
		if (!ready) return [];
		return cart.map((line) => {
			const product = products.find((item) => item.id === line.productId) ?? null;
			const purchasable = product && forSale(product) ? Math.min(line.qty, product.stock) : 0;
			return {
				product,
				productId: line.productId,
				qty: line.qty,
				size: line.size || "",
				purchasable
			};
		});
	}, [
		ready,
		cart,
		products
	]);
}
var OPEN_SHOP = {
	q: "",
	species: "all",
	cat: "all",
	brand: "all"
};
var tones = {
	primary: "bg-primary text-primary-ink",
	forest: "bg-forest text-forest-ink",
	ghost: "border border-line bg-surface text-ink"
};
function buttonClass(tone = "primary", extra = "") {
	return `lux-btn inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-center text-base font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${tones[tone]} ${extra}`;
}
function Button({ tone = "primary", className = "", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: buttonClass(tone, className)
	});
}
var fieldClass = "h-12 w-full rounded-2xl border border-line bg-surface px-4 text-base text-ink outline-none";
var areaClass = "min-h-28 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-ink outline-none";
function Field({ label, required, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "mb-2 block text-sm text-muted",
			children: [
				required ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-red-600",
					"aria-hidden": true,
					children: "*"
				}) : null,
				required ? " " : null,
				label
			]
		}), children]
	});
}
function Qty({ value, max, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "inline-flex items-center rounded-full border border-line bg-surface",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "grid h-11 w-11 place-items-center disabled:opacity-40",
				"aria-label": "کم کردن",
				disabled: value <= 1,
				onClick: () => onChange(value - 1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-8 text-center text-sm tabular-nums",
				children: num(value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "grid h-11 w-11 place-items-center disabled:opacity-40",
				"aria-label": "زیاد کردن",
				disabled: value >= max,
				onClick: () => onChange(value + 1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
			})
		]
	});
}
function Shell({ children }) {
	const path = useRouterState({ select: (state) => state.location.pathname });
	const lines = useCartView().flatMap((line) => line.product && line.purchasable > 0 ? [{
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
	const count = lines.reduce((sum, line) => sum + line.qty, 0);
	const bar = count > 0 && path !== "/cart" && path !== "/checkout" && path !== "/admin";
	const shopOn = path === "/shop" || path.startsWith("/product");
	const sms = useSmsSession();
	const members = useShop((state) => state.members);
	const known = personName(member?.name) || personName(members.find((item) => item.phone === sms.phone)?.name);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-bg/95 pt-[env(safe-area-inset-top)] backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center gap-3 px-4 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex shrink-0 flex-col items-center",
							"aria-label": "فندق، صفحه اصلی",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/brand/logo-en.png",
								alt: "",
								width: 1140,
								height: 975,
								decoding: "async",
								className: "h-14 w-auto sm:h-16"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: "mt-1 whitespace-nowrap text-center font-serif text-[10px] italic leading-none tracking-[0.16em] text-ink sm:text-[11px]",
								children: "With every paw"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "ms-6 hidden items-center gap-6 lg:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop",
								search: OPEN_SHOP,
								className: `text-sm font-semibold ${shopOn ? "text-sea" : "text-ink"}`,
								children: "فروشگاه"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/orders",
								className: `text-sm font-semibold ${path === "/orders" ? "text-sea" : "text-ink"}`,
								children: "سفارش‌ها"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ms-auto flex items-center gap-2",
							children: [known ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex h-10 items-center rounded-full border border-line bg-surface px-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/profile",
										className: "name-link font-semibold",
										children: known
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mx-2 h-4 w-px bg-ink/30",
										"aria-hidden": true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											useShop.setState({ memberId: null });
											sms.logout();
										},
										children: "خروج"
									})
								]
							}) : sms.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/signup",
								className: "text-sm font-semibold text-sea",
								children: "برای ثبت نام اینجا کلیک کنید"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/register",
								className: "inline-flex h-10 items-center rounded-full bg-primary px-3 text-sm font-semibold text-primary-ink",
								children: "ورود"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/cart",
								"aria-label": "سبد خرید",
								className: "relative grid h-11 w-11 place-items-center rounded-full border border-line bg-surface",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5" }), count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-1 -left-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-ink",
									children: num(count)
								}) : null]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: `mx-auto w-full max-w-6xl px-4 py-6 ${path === "/admin" ? "" : bar ? "pb-[calc(11rem+env(safe-area-inset-bottom))] lg:pb-32" : "pb-[calc(6.5rem+env(safe-area-inset-bottom))] lg:pb-12"}`,
				children: [children, path === "/admin" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "mt-16 border-t border-line pt-8 pb-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/brand/logo-en.png",
						alt: "Fandogh",
						width: 1140,
						height: 975,
						loading: "lazy",
						decoding: "async",
						className: "h-16 w-auto"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("address", {
						className: "mt-6 not-italic",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid max-w-md gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs text-muted",
									children: "آدرس"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 leading-7 text-ink",
									children: "تهران، سعادت آباد، کوی‌فراز، شهرک بوعلی، مرکز خرید بوعلی، پلاک ۴۰"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs text-muted",
									children: "تلفن پشتیبانی"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "tel:+989213942404",
									dir: "ltr",
									"aria-label": "تلفن پشتیبانی فندق، +98 921 394 2404",
									className: "inline-flex min-h-11 items-center font-semibold tracking-wide text-sea",
									children: "+98 921 394 2404"
								}) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs text-muted",
									children: "اینستاگرام"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://instagram.com/fandoghpet.ir",
									dir: "ltr",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex min-h-11 items-center font-semibold text-sea",
									children: "@fandoghpet.ir"
								}) })] })
							]
						})
					})]
				})]
			}),
			bar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-0 z-40 border-t border-line bg-surface/95 p-3 backdrop-blur-md bottom-[calc(4.25rem+env(safe-area-inset-bottom))] lg:bottom-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [num(count), " کالا در سبد"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold tabular-nums",
							children: toman(priced.total)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/checkout",
						search: { order: "" },
						className: `${buttonClass("primary")} ms-auto`,
						children: "تسویه"
					})]
				})
			}) : null,
			path === "/admin" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid h-[4.25rem] grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							to: "/",
							on: path === "/",
							label: "خانه",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							to: "/shop",
							search: OPEN_SHOP,
							on: shopOn,
							label: "فروشگاه",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							to: "/cart",
							on: path === "/cart",
							label: "سبد",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5" }),
							badge: count
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
							to: "/orders",
							on: path === "/orders",
							label: "سفارش‌ها",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-5" })
						})
					]
				})
			})
		]
	});
}
function Tab({ to, search, on, label, icon, badge = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		search,
		className: `relative grid place-items-center gap-1 text-[11px] font-semibold ${on ? "text-sea" : "text-muted"}`,
		children: [
			icon,
			label,
			badge > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute top-1.5 left-1/2 ms-2 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] text-primary-ink",
				children: num(badge)
			}) : null
		]
	});
}
//#endregion
export { Shell as a, fieldClass as c, useProducts as d, Qty as i, useCartView as l, Field as n, areaClass as o, OPEN_SHOP as r, buttonClass as s, Button as t, useMember as u };
