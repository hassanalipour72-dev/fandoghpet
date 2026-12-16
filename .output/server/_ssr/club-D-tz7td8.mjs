import { i as __toESM } from "../_runtime.mjs";
import { d as formatPhone } from "./format-DeqFFlzV.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as useShop } from "./types-C_KWq3PS.mjs";
import { i as Shell, l as useMember, n as Field, s as fieldClass, t as Button, u as useProducts } from "./shell-CwnZscTW.mjs";
import { n as shrinkPhoto } from "./media-DjlbbgwB.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/club-D-tz7td8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ClubPage() {
	const ready = useShop((state) => state.ready);
	const member = useMember();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold text-sea",
			children: "باشگاه مشتریان"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-5xl",
			children: "یک کارت، برای هر خرید"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-xl leading-7 text-muted",
			children: "عضویت رایگان است. مشخصات تو و حیوانت روی همین کارت می‌ماند."
		}),
		!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-muted",
			children: "کارت را می‌آورم…"
		}) : null,
		ready && member ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {}) : null,
		ready && member ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyPhotos, {}) : null,
		ready && !member ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Join, {}) : null
	] });
}
function Card() {
	const member = useMember();
	if (!member) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mt-8 max-w-lg rounded-3xl bg-forest p-6 text-forest-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-start justify-between gap-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "کارت فندق"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-4xl",
					children: member.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					dir: "ltr",
					className: "mt-1 text-left text-sm text-forest-ink/80",
					children: formatPhone(member.phone)
				}),
				member.petName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-forest-ink/80",
					children: [
						member.petName,
						member.petSpecies === "dog" ? "، سگ" : member.petSpecies === "cat" ? "، گربه" : "",
						member.breed ? `، ${member.breed}` : ""
					]
				}) : null
			] })
		})
	});
}
function MyPhotos() {
	const member = useMember();
	const reviews = useShop((state) => state.reviews).filter((item) => item.memberId === member?.id);
	const products = useProducts();
	if (!member) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8 max-w-lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "عکس نظرها"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "برای هر نظر یک عکس از همین پنل می‌گذاری."
			}),
			reviews.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted",
				children: "هنوز نظری ننوشتی. از صفحهٔ کالا بنویس."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3",
				children: reviews.map((review) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-3xl border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: products.find((item) => item.id === review.productId)?.name ?? "کالا"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 line-clamp-3 leading-7",
							children: review.text
						}),
						review.photo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: review.photo,
							alt: "",
							className: "mt-3 h-32 w-32 rounded-2xl object-cover"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-3 block text-sm",
							children: ["عکس", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${fieldClass} mt-2`,
								type: "file",
								accept: "image/*",
								onChange: (event) => {
									const file = event.target.files?.[0];
									if (!file) return;
									shrinkPhoto(file).then((src) => {
										const result = useShop.getState().setReviewPhoto(review.id, src);
										toast(result.ok ? "عکس گذاشته شد." : result.error);
									}).catch((reason) => toast(reason.message));
								}
							})]
						})
					]
				}, review.id))
			})
		]
	});
}
function Join() {
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-8 max-w-lg rounded-3xl border border-line bg-surface p-5",
		onSubmit: (event) => {
			event.preventDefault();
			const result = useShop.getState().joinClub(name, phone);
			if (!result.ok) {
				setError(result.error);
				return;
			}
			setError("");
			toast("کارت باشگاه ساخته شد");
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "عضویت، همین حالا"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "نام",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: name,
						onChange: (event) => setName(event.target.value),
						required: true
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "موبایل",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: phone,
						onChange: (event) => setPhone(event.target.value),
						inputMode: "tel",
						dir: "ltr",
						placeholder: "09121234567",
						required: true
					})
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-plum",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				className: "mt-4 w-full",
				children: "کارت را بساز"
			})
		]
	});
}
//#endregion
export { ClubPage as component };
