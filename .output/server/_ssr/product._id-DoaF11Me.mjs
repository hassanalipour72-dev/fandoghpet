import { i as __toESM } from "../_runtime.mjs";
import { b as speciesLabel, l as forSale, m as num, s as categoryLabel, v as pricedSizes, w as wordCount } from "./format-BTgYJyiz.mjs";
import { S as useNavigate, Z as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as useShop, r as dynamicPrice } from "./store-CNhf4h7g.mjs";
import { a as Shell, d as useProducts, i as Qty, n as Field, o as areaClass, r as OPEN_SHOP, s as buttonClass, t as Button, u as useMember } from "./shell-D8wAWfvv.mjs";
import { t as aparatEmbed } from "./media-DjlbbgwB.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Route } from "./router-DxWjWP1o.mjs";
import { t as ProductCard } from "./product-card-C1YFTfGN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._id-DoaF11Me.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductPage() {
	const { id } = Route.useParams();
	const navigate = useNavigate();
	const products = useProducts();
	const extras = useShop((state) => state.categories);
	const inactiveCategories = useShop((state) => state.inactiveCategories) ?? [];
	const product = products.find((item) => item.id === id && forSale(item));
	const [qty, setQty] = (0, import_react.useState)(1);
	const sizes = product ? pricedSizes(product) : [];
	const [size, setSize] = (0, import_react.useState)(sizes[0] ?? "");
	const rules = useShop((state) => state.priceRules) ?? [];
	const member = useMember();
	const sale = product ? dynamicPrice(product, size, rules, {
		qty,
		member: Boolean(member)
	}) : {
		base: 0,
		price: 0,
		name: ""
	};
	(0, import_react.useEffect)(() => {
		setSize(product ? pricedSizes(product)[0] ?? "" : "");
	}, [product?.id, product?.inactiveSizes?.join("|")]);
	if (!product) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl",
			children: "این کالا نیست"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-muted",
			children: "شاید تمام شده یا از فروشگاه برداشته شده."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/shop",
			search: OPEN_SHOP,
			className: `${buttonClass("primary")} mt-6`,
			children: "برگرد به فروشگاه"
		})
	] });
	const related = products.filter((item) => forSale(item) && !inactiveCategories.includes(item.category) && item.id !== product.id && (item.species === product.species || item.species === "both")).slice(0, 4);
	const soldOut = product.stock <= 0;
	const shots = [
		product.photos?.[0],
		product.photos?.[1],
		product.photos?.[2]
	].filter((item) => Boolean(item));
	const gallery = shots.length > 0 ? shots : [product.image];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				search: OPEN_SHOP,
				className: "text-sea",
				children: "فروشگاه"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [" / ", categoryLabel(product.category, extras)] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid items-start gap-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: gallery[0],
						alt: product.name,
						fetchPriority: "high",
						decoding: "async",
						className: "aspect-[3/4] w-full rounded-3xl bg-white object-contain"
					}),
					gallery.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-3",
						children: gallery.slice(1).map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src,
							alt: "",
							className: "aspect-[3/4] w-full rounded-2xl bg-white object-contain"
						}, src.slice(0, 48)))
					}) : null,
					[product.video, product.video2].map((link) => {
						const src = aparatEmbed(link ?? "");
						if (!src) return null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							src,
							title: product.name,
							className: "aspect-video w-full rounded-3xl",
							allow: "autoplay; fullscreen",
							allowFullScreen: true
						}, src);
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-sea",
					children: speciesLabel(product.species)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-5xl",
					children: product.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: product.unit
				}),
				sale.price > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-2xl font-semibold tabular-nums",
					children: [
						num(sale.price),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-base font-normal text-muted",
							children: "تومان"
						}),
						sale.price < sale.base ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-2 text-base font-normal text-muted line-through",
							children: num(sale.base)
						}) : null,
						sale.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm font-normal text-plum",
							children: sale.name
						}) : null
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 leading-7 text-ink",
					children: product.blurb
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 whitespace-pre-line leading-7 text-muted",
					children: product.detail
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: soldOut ? "الان ناموجود است." : product.stock <= 4 ? `فقط ${num(product.stock)} عدد مانده.` : "موجود است و آماده ارسال."
				}),
				sizes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 flex flex-wrap gap-2",
					children: sizes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": item === size,
						className: `h-11 rounded-full border px-4 text-sm ${item === size ? "border-primary bg-primary text-primary-ink" : "border-line bg-white"}`,
						onClick: () => setSize(item),
						children: item
					}, item))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Qty, {
							value: Math.min(qty, Math.max(product.stock, 1)),
							max: Math.max(product.stock, 1),
							onChange: setQty
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							disabled: soldOut || (product.sizes?.length ?? 0) > 0 && sizes.length === 0,
							onClick: () => {
								const ok = useShop.getState().addToCart(product.id, qty, size);
								toast(ok ? "رفت توی سبد" : "موجودی کافی نیست");
							},
							children: "افزودن به سبد"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							tone: "ghost",
							disabled: soldOut || (product.sizes?.length ?? 0) > 0 && sizes.length === 0,
							onClick: () => {
								useShop.getState().clearCart();
								if (!useShop.getState().addToCart(product.id, qty, size)) {
									toast("موجودی کافی نیست");
									return;
								}
								navigate({
									to: "/checkout",
									search: { order: "" }
								});
							},
							children: "خرید سریع"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: "خرید سریع سبد فعلی را با همین کالا عوض می‌کند و می‌برد سراغ آدرس."
				})
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviews, { productId: product.id }),
		related.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "کنارش این‌ها را هم می‌برند"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4",
				children: related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: item }, item.id))
			})]
		}) : null
	] });
}
function Reviews({ productId }) {
	const reviews = useShop((state) => state.reviews).filter((item) => item.productId === productId);
	const member = useMember();
	const [text, setText] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const words = wordCount(text);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-12 max-w-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "نظرها"
			}),
			member ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 grid gap-3",
				onSubmit: (event) => {
					event.preventDefault();
					const result = useShop.getState().addReview(productId, text);
					if (!result.ok) {
						setError(result.error);
						return;
					}
					setText("");
					setError("");
					toast("نظر ثبت شد. عکس را در باشگاه می‌توانی بگذاری.");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "نظر تو، تا ۱۰۰۰ کلمه",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: areaClass,
							value: text,
							onChange: (event) => setText(event.target.value),
							rows: 5
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [num(words), " از ۱۰۰۰ کلمه"]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-plum",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "ثبت نظر"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-muted",
				children: [
					"برای نوشتن نظر، اول از",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/register",
						className: "text-sea",
						children: "ورود"
					}),
					" ",
					"عضو شو."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 grid gap-3",
				children: reviews.map((review) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-3xl border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: review.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 leading-7",
							children: review.text
						}),
						review.photo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: review.photo,
							alt: "",
							className: "mt-3 h-40 w-40 rounded-2xl object-cover"
						}) : null
					]
				}, review.id))
			})
		]
	});
}
//#endregion
export { ProductPage as component };
