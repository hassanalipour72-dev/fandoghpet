import { i as __toESM } from "../_runtime.mjs";
import { S as toman, h as num, o as addressText } from "./format-DeqFFlzV.mjs";
import { S as useNavigate, Z as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as dynamicPrice, d as useShop, f as useSmsSession, o as quote, t as OPEN_SHOP } from "./types-C_KWq3PS.mjs";
import { a as areaClass, c as useCartView, i as Shell, l as useMember, n as Field, o as buttonClass, s as fieldClass, t as Button } from "./shell-CwnZscTW.mjs";
import { i as Route$7 } from "./router-B3ujUDyb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-BkQ90tuW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CheckoutPage() {
	const { order: orderId } = Route$7.useSearch();
	const ready = useShop((state) => state.ready);
	const placed = useShop((state) => state.orders).find((order) => order.id === orderId);
	if (orderId) {
		if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-16 text-center text-muted",
			children: "سفارش را می‌آورم…"
		}) });
		if (!placed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl",
			children: "این سفارش پیدا نشد"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/orders",
			className: `${buttonClass("primary")} mt-6`,
			children: "سفارش‌های من"
		})] });
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-sea",
				children: "ثبت شد"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-5xl",
				children: "سفارش گرفتم"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-md leading-7 text-muted",
				children: "شماره را نگه دار. وضعیت را از بخش سفارش‌ها می‌بینی."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-lg rounded-3xl border border-line bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "شماره سفارش"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "ltr",
						className: "mt-1 text-left text-2xl font-semibold",
						children: placed.id
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 font-semibold tabular-nums",
						children: toman(placed.total)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardPay, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 grid gap-1 text-sm",
						children: placed.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								item.name,
								item.size ? `، ${item.size}` : "",
								" × ",
								num(item.qty)
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: toman(item.price * item.qty)
							})]
						}, item.productId))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/orders",
					className: buttonClass("primary"),
					children: "پیگیری سفارش"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/shop",
					search: OPEN_SHOP,
					className: buttonClass("ghost"),
					children: "ادامه خرید"
				})]
			})
		] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckoutForm, {});
}
function CheckoutForm() {
	const navigate = useNavigate();
	const member = useMember();
	const view = useCartView();
	const coupons = useShop((state) => state.coupons);
	const ready = useShop((state) => state.ready);
	const sms = useSmsSession();
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [picked, setPicked] = (0, import_react.useState)("");
	const [fresh, setFresh] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [join, setJoin] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [filled, setFilled] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [extra, setExtra] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!member || filled) return;
		setName(member.name);
		setPhone(member.phone);
		const first = addressText(member.addresses?.[0] ?? {});
		if (first.length >= 10) {
			setAddress(first);
			setPicked(first);
		}
		setJoin(false);
		setFilled(true);
	}, [member, filled]);
	(0, import_react.useEffect)(() => {
		if (!sms.phone || phone) return;
		setPhone(sms.phone);
	}, [sms.phone, phone]);
	const saved = (member?.addresses ?? []).map((item) => addressText(item)).filter((text) => text.length >= 10);
	const rules = useShop((state) => state.priceRules) ?? [];
	const lines = view.flatMap((line) => line.product && line.purchasable > 0 ? [{
		product: line.product,
		qty: line.purchasable,
		size: line.size
	}] : []);
	const subtotal = lines.reduce((sum, line) => sum + dynamicPrice(line.product, line.size, rules, {
		qty: line.qty,
		member: Boolean(member)
	}).price * line.qty, 0);
	const typed = code.trim();
	const coupon = coupons.find((item) => item.active && item.code.toLowerCase() === typed.toLowerCase()) ?? null;
	let couponError = "";
	if (typed && !coupon) couponError = "این کد را نداریم.";
	else if (coupon && subtotal < coupon.min) couponError = `این کد از ${toman(coupon.min)} به بالا است.`;
	const priced = quote({
		lines,
		coupon: couponError ? null : coupon,
		tierMin: 0,
		pointsBalance: 0,
		usePoints: false,
		rules,
		member: Boolean(member)
	});
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-16 text-center text-muted",
		children: "تسویه را آماده می‌کنم…"
	}) });
	if (lines.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-5xl",
		children: "سبد خالی است"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/shop",
		search: OPEN_SHOP,
		className: `${buttonClass("primary")} mt-6`,
		children: "برو فروشگاه"
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-5xl",
		children: "تسویه"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-6 grid items-start gap-6 lg:grid-cols-[1fr_320px]",
		onSubmit: (event) => {
			event.preventDefault();
			if (busy) return;
			if (couponError) {
				setError(couponError);
				return;
			}
			setBusy(true);
			const result = useShop.getState().placeOrder({
				name,
				phone,
				address,
				note,
				pay: "online",
				couponCode: typed,
				usePoints: false,
				join: member ? false : join
			});
			setBusy(false);
			if (!result.ok) {
				setError(result.error);
				return;
			}
			navigate({
				to: "/checkout",
				search: { order: result.id },
				replace: true
			});
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "order-2 grid gap-4 lg:order-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardPay, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "نام",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: name,
						onChange: (event) => setName(event.target.value),
						autoComplete: "name",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "موبایل",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: phone,
						onChange: (event) => setPhone(event.target.value),
						inputMode: "tel",
						autoComplete: "tel",
						dir: "ltr",
						placeholder: "09121234567",
						required: true
					})
				}),
				saved.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: "ارسال به"
						}),
						saved.map((text) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `min-h-11 rounded-2xl border px-4 py-3 text-right text-sm leading-6 ${picked === text && !fresh ? "border-primary bg-primary/40" : "border-line bg-white"}`,
							onClick: () => {
								setAddress(text);
								setPicked(text);
								setFresh(false);
							},
							children: text
						}, text)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `min-h-11 rounded-full border px-4 text-sm font-semibold ${fresh ? "border-primary bg-primary/40" : "border-line"}`,
							onClick: () => {
								setFresh(true);
								setAddress("");
								setPicked("");
							},
							children: "آدرس دیگر"
						})
					]
				}) : null,
				saved.length === 0 || fresh ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "آدرس",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: areaClass,
						value: address,
						onChange: (event) => setAddress(event.target.value),
						autoComplete: "street-address",
						placeholder: "تهران، خیابان، پلاک، واحد",
						required: true
					})
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 text-right text-sm font-semibold text-sea",
					onClick: () => setExtra((open) => !open),
					children: extra ? "بستن" : "کد تخفیف یا یادداشت برای پیک"
				}),
				extra ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "یادداشت برای پیک، اگر لازم است",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: note,
							onChange: (event) => setNote(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "کد تخفیف",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: code,
							onChange: (event) => setCode(event.target.value.toUpperCase()),
							dir: "ltr",
							placeholder: "کد"
						})
					}),
					couponError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-plum",
						children: couponError
					}) : null
				] }) : null,
				!member ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-start gap-3 rounded-2xl border border-line bg-surface p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						className: "mt-1 size-4 accent-forest",
						checked: join,
						onChange: (event) => setJoin(event.target.checked)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-semibold",
						children: "عضو باشگاه شو"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-muted",
						children: "رایگان است و مشخصاتت برای خرید بعدی می‌ماند."
					})] })]
				}) : null,
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-plum",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: busy,
					className: "w-full",
					children: "ثبت سفارش"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "order-1 h-fit rounded-3xl border border-line bg-surface p-5 lg:sticky lg:top-24 lg:order-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-3",
				children: lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: line.product.image,
							alt: "",
							loading: "lazy",
							decoding: "async",
							className: "h-14 w-14 rounded-xl object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-semibold",
								children: line.product.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted",
								children: [
									line.size ? `${line.size} · ` : "",
									"× ",
									num(line.qty)
								]
							})]
						}),
						dynamicPrice(line.product, line.size, rules, {
							qty: line.qty,
							member: Boolean(member)
						}).price > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm tabular-nums",
							children: toman(dynamicPrice(line.product, line.size, rules, {
								qty: line.qty,
								member: Boolean(member)
							}).price * line.qty)
						}) : null
					]
				}, `${line.product.id}-${line.size}`))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 border-t border-line pt-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sum, {
						label: "کالاها",
						value: toman(priced.subtotal)
					}),
					priced.tierOff > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sum, {
						label: "تخفیف سطح خانواده",
						value: `− ${toman(priced.tierOff)}`
					}) : null,
					priced.couponOff > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sum, {
						label: "کد تخفیف",
						value: `− ${toman(priced.couponOff)}`
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sum, {
						label: "ارسال",
						value: priced.freeShip ? "رایگان" : toman(priced.shipping)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex items-center justify-between font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قابل پرداخت" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: toman(priced.total)
						})]
					})
				]
			})]
		})]
	})] });
}
function CardPay() {
	const [copied, setCopied] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold",
				children: "واریز به کارت"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				dir: "ltr",
				className: "mt-2 text-left text-xl font-semibold tracking-wide",
				children: "6219 8619 2699 1547"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-2 min-h-11 text-sm font-semibold text-sea",
				onClick: () => {
					navigator.clipboard?.writeText("6219861926991547").then(() => {
						setCopied(true);
					});
				},
				children: copied ? "شماره کارت کپی شد" : "کپی شماره کارت"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm leading-7",
				children: [
					"مبلغ را به این کارت واریز کنید. بعد تصویر رسید را در بله به",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "font-semibold text-sea",
						href: "tel:+989213942404",
						children: "۰۹۲۱ ۳۹۴ ۲۴۰۴"
					}),
					" ",
					"بفرستید، یا با همین شماره تماس بگیرید."
				]
			})
		]
	});
}
function Sum({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between py-1",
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
export { CheckoutPage as component };
