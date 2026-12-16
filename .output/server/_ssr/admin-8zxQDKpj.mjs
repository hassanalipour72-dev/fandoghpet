import { i as __toESM } from "../_runtime.mjs";
import { S as toman, _ as parseMoney, a as STATUS_ORDER, b as sizePrice, c as categoryLabel, d as formatPhone, g as offeredSizes, h as num, i as STATUS_LABEL, n as CATEGORIES, o as addressText, p as measureLabel, r as PAY_LABEL, s as brandPrefix, t as BASE_UNITS, u as forSale, w as when, x as speciesLabel } from "./format-D3D5AQ8k.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as saveSms, d as useShop, l as sendTestSms, u as smsStatus } from "./types-DM1v46XJ.mjs";
import { a as areaClass, i as Shell, n as Field, s as fieldClass, t as Button, u as useProducts } from "./shell-BZWsvMWp.mjs";
import { n as shrinkPhoto, t as aparatEmbed } from "./media-DjlbbgwB.mjs";
import { a as showShamsi } from "./shamsi-CcSaA_Ag.mjs";
import { n as adminSession, t as adminEnter } from "./api-BvPaeFu6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-8zxQDKpj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	{
		id: "home",
		label: "نمای کلی"
	},
	{
		id: "products",
		label: "کالاها"
	},
	{
		id: "orders",
		label: "سفارش‌ها"
	},
	{
		id: "members",
		label: "اعضا"
	},
	{
		id: "coupons",
		label: "تخفیف"
	},
	{
		id: "prices",
		label: "قیمت پویا"
	},
	{
		id: "sms",
		label: "پیامک"
	}
];
function AdminPage() {
	const ready = useShop((state) => state.ready);
	const unlocked = useShop((state) => state.unlocked);
	const [tab, setTab] = (0, import_react.useState)("products");
	(0, import_react.useEffect)(() => {
		adminSession().then((session) => {
			if (session.ok) useShop.getState().unlock();
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold text-sea",
			children: "پنل مدیریت"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-1 font-display text-5xl",
			children: "فروشگاه فندق"
		}),
		!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-muted",
			children: "در حال باز کردن پنل…"
		}) : null,
		ready && !unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {}) : null,
		ready && unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 flex gap-2 overflow-x-auto pb-1",
			children: [TABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setTab(item.id),
				className: `h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${tab === item.id ? "bg-primary text-primary-ink" : "border border-line bg-surface text-ink"}`,
				children: item.label
			}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => useShop.getState().lock(),
				className: "h-11 shrink-0 px-3 text-sm text-muted",
				children: "قفل"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6",
			children: [
				tab === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, {}) : null,
				tab === "products" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Products, {}) : null,
				tab === "orders" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orders, {}) : null,
				tab === "members" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Members, {}) : null,
				tab === "coupons" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coupons, {}) : null,
				tab === "prices" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pricing, {}) : null,
				tab === "sms" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmsSettings, {}) : null
			]
		})] }) : null
	] });
}
function Lock() {
	const [pin, setPin] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-6 max-w-sm rounded-3xl border border-line bg-surface p-5",
		onSubmit: (event) => {
			event.preventDefault();
			adminEnter({ data: { password: pin } }).then((result) => {
				if (result.ok) useShop.getState().unlock();
				else setError(result.error);
			}).catch(() => setError("ورود انجام نشد. دوباره بزن."));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "کلمه ورود",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					value: pin,
					onChange: (event) => setPin(event.target.value),
					dir: "ltr",
					autoComplete: "off",
					placeholder: "ADMIN"
				})
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-plum",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				className: "mt-4 w-full",
				children: "ورود"
			})
		]
	});
}
function Overview() {
	const orders = useShop((state) => state.orders);
	const members = useShop((state) => state.members);
	const products = useProducts();
	const revenue = orders.filter((order) => order.status !== "cancelled").reduce((sum, order) => sum + order.total, 0);
	const open = orders.filter((order) => order.status === "new" || order.status === "preparing" || order.status === "shipped").length;
	const low = products.filter((product) => forSale(product) && product.stock > 0 && product.stock <= 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "فروش ثبت‌شده",
					value: num(revenue),
					hint: "تومان"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "سفارش باز",
					value: num(open),
					hint: "در جریان"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "اعضای باشگاه",
					value: num(members.length),
					hint: "نفر"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "رو به اتمام",
					value: num(low.length),
					hint: "کالا"
				})
			]
		}), low.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl border border-line bg-surface p-4 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: "موجودی کم"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 grid gap-1 text-muted",
				children: low.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					product.name,
					" · ",
					num(product.stock),
					" عدد"
				] }, product.id))
			})]
		}) : null]
	});
}
function Stat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-2xl font-semibold tabular-nums",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: hint
			})
		]
	});
}
var EMPTY = {
	id: "",
	name: "",
	species: "dog",
	category: "food",
	price: "",
	stock: "10",
	unit: "عدد",
	blurb: "",
	detail: "",
	sizeRows: [],
	image: "/shop/d-kibble.jpg",
	photos: [
		"",
		"",
		""
	],
	video: "",
	video2: "",
	active: true
};
function Products() {
	const products = useProducts();
	const extraCategories = useShop((state) => state.categories) ?? [];
	const hiddenCategories = useShop((state) => state.hiddenCategories) ?? [];
	const inactiveCategories = useShop((state) => state.inactiveCategories) ?? [];
	const categories = [...CATEGORIES, ...extraCategories].filter((category) => !hiddenCategories.includes(category.id));
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [amount, setAmount] = (0, import_react.useState)("");
	const [unit, setUnit] = (0, import_react.useState)("کیلوگرم");
	const [newUnit, setNewUnit] = (0, import_react.useState)("");
	const [sizePriceDraft, setSizePriceDraft] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [confirmId, setConfirmId] = (0, import_react.useState)(null);
	const [confirmCategory, setConfirmCategory] = (0, import_react.useState)(null);
	const [addingCategory, setAddingCategory] = (0, import_react.useState)(false);
	const [categoryName, setCategoryName] = (0, import_react.useState)("");
	const [categorySpecies, setCategorySpecies] = (0, import_react.useState)("dog");
	const [query, setQuery] = (0, import_react.useState)("");
	const customUnits = useShop((state) => state.units) ?? [];
	const units = [...BASE_UNITS, ...customUnits.filter((item) => !BASE_UNITS.includes(item))];
	const [speciesFilter, setSpeciesFilter] = (0, import_react.useState)("all");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [categoryFilter, setCategoryFilter] = (0, import_react.useState)("all");
	const [brandFilter, setBrandFilter] = (0, import_react.useState)("all");
	const [moreFilters, setMoreFilters] = (0, import_react.useState)(false);
	const [view, setView] = (0, import_react.useState)("photo");
	const extraOn = categoryFilter !== "all" || brandFilter !== "all";
	const listed = products.filter((product) => {
		if (speciesFilter !== "all" && product.species !== speciesFilter && product.species !== "both") return false;
		if (statusFilter === "on" && !forSale(product)) return false;
		if (statusFilter === "off" && forSale(product)) return false;
		if (categoryFilter !== "all" && product.category !== categoryFilter) return false;
		if (brandFilter !== "all" && brandFilter !== "other" && !product.id.startsWith(brandPrefix(brandFilter))) return false;
		if (brandFilter === "other" && /^(josera|rc-|nulo-|shayer-|pablo-|gourmet-|winston-|wanpy-|persa-|reflex-|whiskas-|petopia-|catmat-|meocat-)/.test(product.id)) return false;
		const needle = query.trim().toLowerCase();
		if (needle && !`${product.name} ${product.blurb}`.toLowerCase().includes(needle)) return false;
		return true;
	});
	function save() {
		if (!draft) return;
		const stock = parseMoney(draft.stock);
		if (draft.name.trim().length < 2) return setError("نام کالا کوتاه است.");
		if (draft.sizeRows.length === 0) {
			if (!draft.price.trim()) return setError("قیمت را به تومان بنویس.");
		} else if (draft.sizeRows.some((row) => !row.price.trim())) return setError("برای هر وزن قیمت بنویس. صفر یعنی در فروشگاه نشان داده نشود.");
		if (draft.blurb.trim().length < 4) return setError("یک توضیح کوتاه بنویس.");
		if (draft.video.trim() && !aparatEmbed(draft.video)) return setError("لینک اول آپارات نیست.");
		if (draft.video2.trim() && !aparatEmbed(draft.video2)) return setError("لینک دوم آپارات نیست.");
		const sizePrices = Object.fromEntries(draft.sizeRows.map((row) => [row.label, parseMoney(row.price)]));
		const selling = draft.sizeRows.length > 0 ? draft.sizeRows.some((row) => row.active && row.price.trim()) : Boolean(draft.price.trim());
		const price = draft.sizeRows.length > 0 ? selling && draft.sizeRows.some((row) => row.active && parseMoney(row.price) > 0) ? Math.min(...draft.sizeRows.filter((row) => row.active && parseMoney(row.price) > 0).map((row) => parseMoney(row.price))) : 0 : parseMoney(draft.price);
		const next = {
			name: draft.name.trim(),
			species: draft.species,
			category: draft.category,
			price,
			stock,
			unit: draft.unit.trim() || "عدد",
			blurb: draft.blurb.trim(),
			detail: draft.detail.trim() || draft.blurb.trim(),
			sizes: draft.sizeRows.map((row) => row.label),
			inactiveSizes: draft.sizeRows.filter((row) => !row.active).map((row) => row.label),
			sizePrices,
			image: draft.photos.find(Boolean) || draft.image,
			photos: draft.photos,
			video: draft.video.trim(),
			video2: draft.video2.trim(),
			active: draft.active
		};
		if (draft.id) useShop.getState().patchProduct(draft.id, next);
		else useShop.getState().addProduct(next);
		setDraft(null);
		setError("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 overflow-x-auto pb-1",
				children: [categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							category.label,
							animalOf(category) ? ` · ${speciesLabel(animalOf(category))}` : "",
							inactiveCategories.includes(category.id) ? " · غیرفعال" : ""
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `h-8 rounded-full px-2.5 text-xs ${inactiveCategories.includes(category.id) ? "border border-line text-muted" : "bg-primary text-primary-ink"}`,
							onClick: () => useShop.getState().setCategoryActive(category.id, inactiveCategories.includes(category.id)),
							children: inactiveCategories.includes(category.id) ? "غیرفعال" : "فعال"
						}),
						confirmCategory === category.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مطمئنی؟" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "font-semibold text-plum",
								onClick: () => {
									useShop.getState().removeCategory(category.id);
									setConfirmCategory(null);
								},
								children: "بله، حذف شود"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-muted",
								onClick: () => setConfirmCategory(null),
								children: "نه"
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-muted",
							onClick: () => setConfirmCategory(category.id),
							children: "حذف"
						})
					]
				}, category.id)), addingCategory ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex shrink-0 gap-2",
					onSubmit: (event) => {
						event.preventDefault();
						const result = useShop.getState().addCategory(categoryName, categorySpecies);
						if (!result.ok) {
							setError(result.error);
							return;
						}
						setCategoryName("");
						setCategorySpecies("dog");
						setAddingCategory(false);
						setError("");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: categoryName,
							onChange: (event) => setCategoryName(event.target.value),
							placeholder: "نام دسته",
							"aria-label": "نام دسته"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: fieldClass,
							value: categorySpecies,
							"aria-label": "برای کدام حیوان",
							onChange: (event) => setCategorySpecies(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "dog",
									children: "سگ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "cat",
									children: "گربه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "both",
									children: "هر دو"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							children: "بساز"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "دسته جدید",
					onClick: () => setAddingCategory(true),
					className: "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-xl font-semibold text-primary-ink",
					children: "+"
				})]
			}),
			draft ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "grid gap-3 rounded-3xl border border-line bg-surface p-4",
				onSubmit: (event) => {
					event.preventDefault();
					save();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl",
						children: draft.id ? "ویرایش کالا" : "کالای تازه"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "نام",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: draft.name,
							onChange: (event) => setDraft({
								...draft,
								name: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "برای",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: fieldClass,
									value: draft.species,
									onChange: (event) => setDraft({
										...draft,
										species: event.target.value
									}),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "dog",
											children: "سگ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "cat",
											children: "گربه"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "both",
											children: "هر دو"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "دسته",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: fieldClass,
									value: draft.category,
									onChange: (event) => setDraft({
										...draft,
										category: event.target.value
									}),
									children: categories.filter((category) => {
										const kind = animalOf(category) ?? "both";
										return draft.species === "both" || kind === "both" || kind === draft.species;
									}).map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: category.id,
										children: [category.label, animalOf(category) ? ` · ${speciesLabel(animalOf(category))}` : ""]
									}, category.id))
								})
							}),
							draft.sizeRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "قیمت هر واحد، تومان",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									inputMode: "numeric",
									value: draft.price,
									onChange: (event) => setDraft({
										...draft,
										price: event.target.value
									})
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "self-end text-sm text-muted",
								children: "قیمت هر واحد جدا نوشته می‌شود."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "موجودی",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									inputMode: "numeric",
									value: draft.stock,
									onChange: (event) => setDraft({
										...draft,
										stock: event.target.value
									})
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "واحد",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: fieldClass,
							value: units.includes(draft.unit) ? draft.unit : draft.unit || "عدد",
							onChange: (event) => setDraft({
								...draft,
								unit: event.target.value
							}),
							children: [units.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item,
								children: item
							}, item)), draft.unit && !units.includes(draft.unit) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: draft.unit,
								children: draft.unit
							}) : null]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-sm",
							children: "واحد فروش"
						}),
						draft.sizeRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "هنوز واحدی ثبت نشده."
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid gap-2",
							children: draft.sizeRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "grid gap-2 rounded-2xl border border-line px-3 py-2 sm:grid-cols-[1fr_9rem_auto_auto] sm:items-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-0 text-sm",
										children: row.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass,
										inputMode: "numeric",
										"aria-label": `قیمت ${row.label}`,
										placeholder: "قیمت، تومان",
										value: row.price,
										onChange: (event) => setDraft({
											...draft,
											sizeRows: draft.sizeRows.map((item) => item.label === row.label ? {
												...item,
												price: event.target.value
											} : item)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: `h-10 rounded-full px-3 text-sm ${row.active ? "bg-primary text-primary-ink" : "border border-line text-muted"}`,
										onClick: () => setDraft({
											...draft,
											sizeRows: draft.sizeRows.map((item) => item.label === row.label ? {
												...item,
												active: !item.active
											} : item)
										}),
										children: row.active ? "فعال" : "غیرفعال"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "h-10 px-2 text-sm text-muted",
										onClick: () => setDraft({
											...draft,
											sizeRows: draft.sizeRows.filter((item) => item.label !== row.label)
										}),
										children: "حذف"
									})
								]
							}, row.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									inputMode: "decimal",
									value: amount,
									placeholder: "مقدار",
									"aria-label": "مقدار وزن",
									onChange: (event) => setAmount(event.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: fieldClass,
									value: unit,
									"aria-label": "واحد",
									onChange: (event) => setUnit(event.target.value),
									children: units.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: item,
										children: item
									}, item))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									value: newUnit,
									placeholder: "واحد تازه",
									"aria-label": "واحد تازه",
									onChange: (event) => setNewUnit(event.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									tone: "ghost",
									onClick: () => {
										const result = useShop.getState().addUnit(newUnit);
										if (!result.ok) return setError(result.error);
										setUnit(newUnit.trim().replace(/\s+/g, " "));
										setNewUnit("");
										setError("");
									},
									children: "افزودن واحد"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									inputMode: "numeric",
									value: sizePriceDraft,
									placeholder: "قیمت، تومان",
									"aria-label": "قیمت این وزن",
									onChange: (event) => setSizePriceDraft(event.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									onClick: () => {
										const label = measureLabel(amount, unit);
										if (!label) return setError("مقدار را بنویس.");
										if (!sizePriceDraft.trim()) return setError("قیمت این مورد را بنویس. صفر یعنی نشان داده نشود.");
										if (draft.sizeRows.some((row) => row.label === label)) return setError("این مورد هست.");
										setDraft({
											...draft,
											sizeRows: [...draft.sizeRows, {
												label,
												active: true,
												price: sizePriceDraft
											}]
										});
										setAmount("");
										setSizePriceDraft("");
										setError("");
									},
									children: "افزودن وزن"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: "مقدار را بنویس و واحد را انتخاب کن. واحد تازه برای دفعه‌های بعد هم می‌ماند."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "توضیح کوتاه",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: areaClass,
							value: draft.blurb,
							onChange: (event) => setDraft({
								...draft,
								blurb: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "جزئیات، اختیاری",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: areaClass,
							value: draft.detail,
							onChange: (event) => setDraft({
								...draft,
								detail: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 sm:grid-cols-3",
						children: draft.photos.map((photo, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
							label: `عکس ${index + 1}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								type: "file",
								accept: "image/*",
								onChange: (event) => {
									const file = event.target.files?.[0];
									if (!file) return;
									shrinkPhoto(file).then((src) => {
										const photos = [...draft.photos];
										photos[index] = src;
										setDraft({
											...draft,
											photos,
											image: photos.find(Boolean) || draft.image
										});
										setError("");
									}).catch((reason) => setError(reason.message));
								}
							}), photo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: photo,
								alt: "",
								className: "mt-2 h-20 w-20 rounded-xl object-cover"
							}) : null]
						}, index))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "لینک آپارات ۱",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							dir: "ltr",
							value: draft.video,
							placeholder: "https://www.aparat.com/v/...",
							onChange: (event) => setDraft({
								...draft,
								video: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "لینک آپارات ۲",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							dir: "ltr",
							value: draft.video2,
							placeholder: "https://www.aparat.com/v/...",
							onChange: (event) => setDraft({
								...draft,
								video2: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "وزنی که فعال باشد و قیمت داشته باشد در فروشگاه می‌آید. وزن غیرفعال در خرید نیست."
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-plum",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							children: draft.id ? "ذخیره" : "افزودن"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							tone: "ghost",
							onClick: () => setDraft(null),
							children: "انصراف"
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				onClick: () => {
					setDraft(EMPTY);
					setError("");
				},
				children: "کالای تازه"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: view === "grid" ? "grid grid-cols-2 gap-3 sm:grid-cols-3" : "grid gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: view === "grid" ? "col-span-full grid gap-3" : "grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: query,
							placeholder: "جستجوی کالا",
							onChange: (event) => setQuery(event.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: speciesFilter === "all",
									onClick: () => setSpeciesFilter("all"),
									children: "همه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: speciesFilter === "dog",
									onClick: () => setSpeciesFilter("dog"),
									children: "سگ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: speciesFilter === "cat",
									onClick: () => setSpeciesFilter("cat"),
									children: "گربه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: statusFilter === "all",
									onClick: () => setStatusFilter("all"),
									children: "هر وضعیت"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: statusFilter === "on",
									onClick: () => setStatusFilter("on"),
									children: "در فروشگاه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: statusFilter === "off",
									onClick: () => setStatusFilter("off"),
									children: "خارج از فروشگاه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: moreFilters || extraOn,
									onClick: () => setMoreFilters((open) => !open),
									children: moreFilters ? "بستن فیلترها" : extraOn ? "فیلتر بیشتر (روشن)" : "فیلتر بیشتر"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: view === "grid",
									onClick: () => setView("grid"),
									children: "مربعی"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: view === "photo",
									onClick: () => setView("photo"),
									children: "لیست با عکس"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: view === "plain",
									onClick: () => setView("plain"),
									children: "بدون عکس"
								})
							]
						}),
						moreFilters ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 rounded-3xl border border-line bg-surface p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: categoryFilter === "all",
									onClick: () => setCategoryFilter("all"),
									children: "همه دسته‌ها"
								}), categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
									on: categoryFilter === category.id,
									onClick: () => setCategoryFilter(category.id),
									children: category.label
								}, category.id))]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "all",
										onClick: () => setBrandFilter("all"),
										children: "همه برندها"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "josera",
										onClick: () => setBrandFilter("josera"),
										children: "جوسرا"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "royal",
										onClick: () => setBrandFilter("royal"),
										children: "رویال کنین"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "nulo",
										onClick: () => setBrandFilter("nulo"),
										children: "نولو شید"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "shayer",
										onClick: () => setBrandFilter("shayer"),
										children: "شایر"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "pablo",
										onClick: () => setBrandFilter("pablo"),
										children: "پابلو"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "gourmet",
										onClick: () => setBrandFilter("gourmet"),
										children: "گورمت"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "winston",
										onClick: () => setBrandFilter("winston"),
										children: "وینستون"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "wanpy",
										onClick: () => setBrandFilter("wanpy"),
										children: "ونپی"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "persa",
										onClick: () => setBrandFilter("persa"),
										children: "پرسا"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "reflex",
										onClick: () => setBrandFilter("reflex"),
										children: "رفلکس"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "whiskas",
										onClick: () => setBrandFilter("whiskas"),
										children: "ویسکاس"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "petopia",
										onClick: () => setBrandFilter("petopia"),
										children: "پتوپیا"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "catmat",
										onClick: () => setBrandFilter("catmat"),
										children: "کت مت"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "meocat",
										onClick: () => setBrandFilter("meocat"),
										children: "میوکت"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
										on: brandFilter === "other",
										onClick: () => setBrandFilter("other"),
										children: "بقیه"
									})
								]
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [num(listed.length), " کالا. غیرفعال در فروشگاه دیده نمی‌شود. برای فروختن، فعال کن و برای هر وزن قیمت بگذار."]
						})
					]
				}), listed.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: view === "grid" ? "grid content-start gap-2 rounded-2xl border border-line bg-surface p-3" : "flex gap-3 rounded-2xl border border-line bg-surface p-3",
					children: [view === "plain" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: product.image,
						alt: "",
						loading: "lazy",
						decoding: "async",
						className: view === "grid" ? "aspect-square w-full rounded-xl bg-white object-contain" : "h-16 w-16 shrink-0 rounded-xl object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: product.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									speciesLabel(product.species),
									" · ",
									categoryLabel(product.category, extraCategories),
									" · ",
									priceHint(product),
									" · ",
									num(product.stock),
									" عدد"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: `h-10 rounded-full px-3 text-sm ${product.active ? "bg-primary text-primary-ink" : "border border-line text-muted"}`,
										onClick: () => useShop.getState().patchProduct(product.id, { active: !product.active }),
										children: product.active ? "فعال" : "غیرفعال"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "h-10 rounded-full border border-line px-3 text-sm",
										onClick: () => {
											setDraft({
												id: product.id,
												name: product.name,
												species: product.species,
												category: product.category,
												price: String(product.price),
												stock: String(product.stock),
												unit: product.unit,
												blurb: product.blurb,
												detail: product.detail,
												sizeRows: (product.sizes ?? []).map((label) => ({
													label,
													active: !(product.inactiveSizes ?? []).includes(label),
													price: product.sizePrices && Object.prototype.hasOwnProperty.call(product.sizePrices, label) ? String(product.sizePrices[label]) : ""
												})),
												image: product.image,
												photos: [
													product.photos?.[0] ?? "",
													product.photos?.[1] ?? "",
													product.photos?.[2] ?? ""
												],
												video: product.video ?? "",
												video2: product.video2 ?? "",
												active: product.active
											});
											setError("");
										},
										children: "ویرایش"
									}),
									confirmId === product.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "h-10 rounded-full bg-primary px-3 text-sm text-primary-ink",
										onClick: () => {
											useShop.getState().removeProduct(product.id);
											setConfirmId(null);
										},
										children: "بله، حذف شود"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "h-10 px-3 text-sm text-muted",
										onClick: () => setConfirmId(product.id),
										children: "حذف"
									})
								]
							})
						]
					})]
				}, product.id))]
			})
		]
	});
}
function priceHint(product) {
	const sizes = offeredSizes(product);
	if (sizes.length === 0) return product.price > 0 ? toman(product.price) : "بدون قیمت";
	const shown = sizes.map((label) => sizePrice(product, label)).filter((value) => value > 0);
	if (shown.length === 0) return "بدون قیمت";
	const min = Math.min(...shown);
	const max = Math.max(...shown);
	return min === max ? toman(min) : `${num(min)} تا ${num(max)} تومان`;
}
function Mini({ on, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: `h-10 rounded-full px-3 text-sm ${on ? "bg-primary text-primary-ink" : "border border-line bg-surface"}`,
		children
	});
}
function animalOf(category) {
	return category.species === "dog" || category.species === "cat" || category.species === "both" ? category.species : null;
}
function Orders() {
	const orders = useShop((state) => state.orders);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const shown = orders.filter((order) => filter === "all" || order.status === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-2 overflow-x-auto pb-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
			on: filter === "all",
			onClick: () => setFilter("all"),
			children: "همه"
		}), STATUS_ORDER.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
			on: filter === status,
			onClick: () => setFilter(status),
			children: STATUS_LABEL[status]
		}, status))]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "grid gap-3",
		children: shown.map((order) => {
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-3xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: order.name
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
							PAY_LABEL[order.pay],
							" · ",
							toman(order.total)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: order.address
					}),
					order.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm",
						children: ["یادداشت: ", order.note]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 text-sm",
						children: order.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							item.name,
							" × ",
							num(item.qty)
						] }, item.productId))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 block text-sm text-muted",
						children: ["وضعیت", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: `${fieldClass} mt-2`,
							value: order.status,
							onChange: (event) => useShop.getState().setStatus(order.id, event.target.value),
							children: STATUS_ORDER.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: status,
								children: STATUS_LABEL[status]
							}, status))
						})]
					})
				]
			}, order.id);
		})
	})] });
}
function Filter({ on, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: `h-10 shrink-0 rounded-full px-3 text-sm ${on ? "bg-ink text-surface" : "border border-line bg-surface"}`,
		children
	});
}
function Members() {
	const members = useShop((state) => state.members) ?? [];
	const orders = useShop((state) => state.orders) ?? [];
	const [q, setQ] = (0, import_react.useState)("");
	const [pet, setPet] = (0, import_react.useState)("all");
	const [ownerSex, setOwnerSex] = (0, import_react.useState)("all");
	const [petSex, setPetSex] = (0, import_react.useState)("all");
	const [province, setProvince] = (0, import_react.useState)("all");
	const [city, setCity] = (0, import_react.useState)("all");
	const [breed, setBreed] = (0, import_react.useState)("all");
	const [sort, setSort] = (0, import_react.useState)("latest");
	const [invoice, setInvoice] = (0, import_react.useState)(null);
	const index = (0, import_react.useMemo)(() => {
		const byPhone = /* @__PURE__ */ new Map();
		const byId = /* @__PURE__ */ new Map();
		for (const order of orders) {
			byId.set(order.id, order);
			const row = byPhone.get(order.phone) ?? {
				count: 0,
				last: 0,
				orders: []
			};
			row.orders.push(order);
			if (order.status !== "cancelled") {
				row.count += 1;
				const time = Date.parse(order.createdAt) || 0;
				if (time > row.last) row.last = time;
			}
			byPhone.set(order.phone, row);
		}
		return {
			byPhone,
			byId
		};
	}, [orders]);
	const cards = (0, import_react.useMemo)(() => members.map((member) => ({
		member,
		text: [
			member.phone,
			member.name,
			member.nationalId,
			member.address,
			member.province,
			member.city,
			member.birth,
			member.petName,
			member.breed,
			member.petAge,
			member.petBirth,
			member.petSpecies === "dog" ? "سگ" : member.petSpecies === "cat" ? "گربه" : "",
			member.ownerGender === "female" ? "زن" : member.ownerGender === "male" ? "مرد" : "",
			member.petGender === "female" ? "ماده" : member.petGender === "male" ? "نر" : ""
		].filter(Boolean).join(" ")
	})), [members]);
	const provinces = (0, import_react.useMemo)(() => [...new Set(members.map((member) => member.province).filter(Boolean))], [members]);
	const cities = (0, import_react.useMemo)(() => [...new Set(members.filter((member) => province === "all" || member.province === province).map((member) => member.city).filter(Boolean))], [members, province]);
	const breeds = (0, import_react.useMemo)(() => [...new Set(members.map((member) => member.breed).filter(Boolean))], [members]);
	const query = q.trim();
	const shown = cards.filter(({ member, text }) => {
		if (pet !== "all" && member.petSpecies !== pet) return false;
		if (ownerSex !== "all" && member.ownerGender !== ownerSex) return false;
		if (petSex !== "all" && member.petGender !== petSex) return false;
		if (province !== "all" && member.province !== province) return false;
		if (city !== "all" && member.city !== city) return false;
		if (breed !== "all" && member.breed !== breed) return false;
		return !query || text.includes(query);
	}).sort((a, b) => {
		const left = index.byPhone.get(a.member.phone);
		const right = index.byPhone.get(b.member.phone);
		if (sort === "most") return (right?.count ?? 0) - (left?.count ?? 0);
		return (right?.last ?? 0) - (left?.last ?? 0);
	});
	const open = invoice ? index.byId.get(invoice) ?? null : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: fieldClass,
				value: q,
				onChange: (event) => setQ(event.target.value),
				placeholder: "جستجو در همهٔ مشخصات",
				"aria-label": "جستجو"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: pet,
						onChange: (event) => setPet(event.target.value),
						"aria-label": "نوع حیوان",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "همهٔ حیوان‌ها"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "dog",
								children: "سگ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "cat",
								children: "گربه"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: ownerSex,
						onChange: (event) => setOwnerSex(event.target.value),
						"aria-label": "جنسیت صاحب",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "جنسیت صاحب"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "female",
								children: "زن"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "male",
								children: "مرد"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: petSex,
						onChange: (event) => setPetSex(event.target.value),
						"aria-label": "جنسیت حیوان",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "جنسیت حیوان"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "female",
								children: "ماده"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "male",
								children: "نر"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: province,
						onChange: (event) => {
							setProvince(event.target.value);
							setCity("all");
						},
						"aria-label": "استان",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "همهٔ استان‌ها"
						}), provinces.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item,
							children: item
						}, item))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: city,
						onChange: (event) => setCity(event.target.value),
						"aria-label": "شهر",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "همهٔ شهرها"
						}), cities.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item,
							children: item
						}, item))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: breed,
						onChange: (event) => setBreed(event.target.value),
						"aria-label": "نژاد",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "همهٔ نژادها"
						}), breeds.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item,
							children: item
						}, item))]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: sort === "latest",
					onClick: () => setSort("latest"),
					children: "آخرین خرید"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
					on: sort === "most",
					onClick: () => setSort("most"),
					children: "بیشترین خرید"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-3",
				children: shown.map(({ member }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberRow, {
					member,
					orders: index.byPhone.get(member.phone)?.orders ?? [],
					onInvoice: setInvoice
				}, member.id))
			}),
			shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: "با این مشخصات عضوی نیست."
			}) : null,
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Invoice, {
				order: open,
				onClose: () => setInvoice(null)
			}) : null
		]
	});
}
function MemberRow({ member, orders, onInvoice }) {
	const [panel, setPanel] = (0, import_react.useState)(null);
	const all = [...orders].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
	const openOrders = all.filter((order) => order.status === "new" || order.status === "preparing" || order.status === "shipped");
	const shownOrders = panel === "open" ? openOrders : all;
	function toggle(next) {
		setPanel((current) => current === next ? null : next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-3xl border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "شماره باشگاه"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				dir: "ltr",
				className: "text-left font-semibold",
				children: formatPhone(member.phone)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "نام و نام خانوادگی"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: member.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: panel === "orders",
						onClick: () => toggle("orders"),
						children: "سفارش‌ها"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: panel === "open",
						onClick: () => toggle("open"),
						children: "سفارش‌های در حال انجام"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
						on: panel === "details",
						onClick: () => toggle("details"),
						children: "جزئیات بیشتر"
					})
				]
			}),
			panel === "orders" || panel === "open" ? shownOrders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: panel === "open" ? "سفارش بازی نیست." : "هنوز سفارشی نیست."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 grid gap-2",
				children: shownOrders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex w-full items-center justify-between gap-3 rounded-2xl border border-line px-3 py-2 text-sm",
					onClick: () => onInvoice(order.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: when(order.createdAt) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: STATUS_LABEL[order.status] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: toman(order.total)
						})
					]
				}) }, order.id))
			}) : null,
			panel === "details" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "شماره باشگاه",
						value: formatPhone(member.phone),
						ltr: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "نام و نام خانوادگی",
						value: member.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "ایمیل",
						value: member.email,
						ltr: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "جنسیت صاحب",
						value: member.ownerGender === "female" ? "زن" : member.ownerGender === "male" ? "مرد" : ""
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "کد ملی",
						value: member.nationalId,
						ltr: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "تاریخ تولد صاحب",
						value: showShamsi(member.birth),
						ltr: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "استان",
						value: member.province
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "شهر",
						value: member.city
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "شماره دوم",
						value: member.phone2 ? formatPhone(member.phone2) : "",
						ltr: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "آدرس",
						value: member.addresses?.length ? "" : member.address
					}),
					(member.addresses ?? []).map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: `آدرس ${num(index + 1)}`,
						value: addressText(item)
					}, item.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "درباره بچه",
						value: member.petAbout
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "نام پت",
						value: member.petName
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "نوع پت",
						value: member.petSpecies === "dog" ? "سگ" : member.petSpecies === "cat" ? "گربه" : ""
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "نژاد پت",
						value: member.breed
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "جنسیت پت",
						value: member.petGender === "female" ? "ماده" : member.petGender === "male" ? "نر" : ""
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "تاریخ تولد پت",
						value: showShamsi(member.petBirth),
						ltr: true
					})
				]
			}) : null
		]
	});
}
function Info({ label, value, ltr }) {
	if (!value) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[9rem_1fr] gap-2 border-b border-line py-2 text-sm last:border-b-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			dir: ltr ? "ltr" : void 0,
			className: ltr ? "text-left" : void 0,
			children: value
		})]
	});
}
function Invoice({ order, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-surface p-5",
			onClick: (event) => event.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "فاکتور"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "ltr",
						className: "text-left text-lg font-semibold",
						children: order.id
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-sm text-muted",
						onClick: onClose,
						children: "بستن"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						when(order.createdAt),
						" · ",
						STATUS_LABEL[order.status],
						" · ",
						PAY_LABEL[order.pay]
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm",
					children: [
						order.name,
						" · ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "ltr",
							children: formatPhone(order.phone)
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: order.address
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-2 text-sm",
					children: order.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							item.name,
							" × ",
							num(item.qty)
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: toman(item.price * item.qty)
						})]
					}, item.productId))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex justify-between border-t border-line pt-3 font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قابل پرداخت" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: toman(order.total)
					})]
				}),
				order.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: ["یادداشت: ", order.note]
				}) : null
			]
		})
	});
}
function Pricing() {
	const rules = useShop((state) => state.priceRules) ?? [];
	const products = useProducts();
	const extraCategories = useShop((state) => state.categories) ?? [];
	const categories = [...CATEGORIES, ...extraCategories];
	const [name, setName] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("percent");
	const [value, setValue] = (0, import_react.useState)("10");
	const [scope, setScope] = (0, import_react.useState)("all");
	const [category, setCategory] = (0, import_react.useState)("food");
	const [species, setSpecies] = (0, import_react.useState)("dog");
	const [find, setFind] = (0, import_react.useState)("");
	const [productId, setProductId] = (0, import_react.useState)("");
	const [when, setWhen] = (0, import_react.useState)("always");
	const [minQty, setMinQty] = (0, import_react.useState)("2");
	const [maxStock, setMaxStock] = (0, import_react.useState)("3");
	const [start, setStart] = (0, import_react.useState)("");
	const [end, setEnd] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [confirmId, setConfirmId] = (0, import_react.useState)(null);
	const picks = products.filter((product) => !find.trim() || product.name.includes(find.trim())).slice(0, 40);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "هر قاعده از قیمت واحد یا وزن کم می‌کند. اگر چند قاعده با هم جور شوند، فقط بیشترین تخفیف اعمال می‌شود. سفارش، قیمت همان لحظه را نگه می‌دارد."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "grid gap-3 rounded-3xl border border-line bg-surface p-4",
				onSubmit: (event) => {
					event.preventDefault();
					const result = useShop.getState().addPriceRule({
						name,
						kind,
						value: parseMoney(value),
						scope,
						category,
						species,
						productId,
						when,
						minQty: parseMoney(minQty) || 2,
						maxStock: parseMoney(maxStock) || 1,
						start,
						end
					});
					if (!result.ok) return setError(result.error);
					setName("");
					setError("");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "نام قاعده",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: name,
							onChange: (event) => setName(event.target.value),
							placeholder: "مثلاً تخفیف عضو"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "نوع تخفیف",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: fieldClass,
								value: kind,
								onChange: (event) => setKind(event.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "percent",
									children: "درصد"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "fixed",
									children: "مبلغ، تومان"
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: kind === "percent" ? "درصد" : "مبلغ، تومان",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								inputMode: "numeric",
								value,
								onChange: (event) => setValue(event.target.value)
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "روی کدام کالا",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: fieldClass,
							value: scope,
							onChange: (event) => setScope(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "همه کالاها"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "category",
									children: "یک دسته"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "species",
									children: "سگ یا گربه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "product",
									children: "یک کالا"
								})
							]
						})
					}),
					scope === "category" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "دسته",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: fieldClass,
							value: category,
							onChange: (event) => setCategory(event.target.value),
							children: categories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.label
							}, item.id))
						})
					}) : null,
					scope === "species" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "گونه",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: fieldClass,
							value: species,
							onChange: (event) => setSpecies(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "dog",
									children: "سگ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "cat",
									children: "گربه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "both",
									children: "هر دو"
								})
							]
						})
					}) : null,
					scope === "product" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: find,
							placeholder: "جستجوی نام کالا",
							onChange: (event) => setFind(event.target.value)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: fieldClass,
							value: productId,
							onChange: (event) => setProductId(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "انتخاب کالا"
							}), picks.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: product.id,
								children: product.name
							}, product.id))]
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "کی اعمال شود",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: fieldClass,
							value: when,
							onChange: (event) => setWhen(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "always",
									children: "همیشه، در بازهٔ تاریخ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "qty",
									children: "از این تعداد به بالا در سبد"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "member",
									children: "فقط عضو باشگاه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "stock",
									children: "وقتی موجودی این تعداد یا کمتر است"
								})
							]
						})
					}),
					when === "qty" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "حداقل تعداد",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "numeric",
							value: minQty,
							onChange: (event) => setMinQty(event.target.value)
						})
					}) : null,
					when === "stock" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "سقف موجودی",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "numeric",
							value: maxStock,
							onChange: (event) => setMaxStock(event.target.value)
						})
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "از تاریخ، اختیاری",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								type: "date",
								value: start,
								onChange: (event) => setStart(event.target.value)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "تا تاریخ، اختیاری",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								type: "date",
								value: end,
								onChange: (event) => setEnd(event.target.value)
							})
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-plum",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "افزودن قاعده"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "grid gap-2",
				children: [rules.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-muted",
					children: "هنوز قاعده‌ای نیست."
				}) : null, rules.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-2xl border border-line bg-surface p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: rule.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: ruleLine(rule, products, extraCategories)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: `h-10 rounded-full px-3 text-sm ${rule.active ? "bg-primary text-primary-ink" : "border border-line text-muted"}`,
								onClick: () => useShop.getState().togglePriceRule(rule.id),
								children: rule.active ? "فعال" : "غیرفعال"
							}), confirmId === rule.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-10 rounded-full bg-primary px-3 text-sm text-primary-ink",
								onClick: () => {
									useShop.getState().removePriceRule(rule.id);
									setConfirmId(null);
								},
								children: "بله، حذف شود"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-10 px-3 text-sm text-muted",
								onClick: () => setConfirmId(rule.id),
								children: "حذف"
							})]
						})
					]
				}, rule.id))]
			})
		]
	});
}
function ruleLine(rule, products, extra) {
	return `${rule.kind === "percent" ? `${num(rule.value)}٪` : toman(rule.value)} تخفیف روی ${rule.scope === "all" ? "همه کالاها" : rule.scope === "category" ? categoryLabel(rule.category, extra) : rule.scope === "species" ? speciesLabel(rule.species) : products.find((product) => product.id === rule.productId)?.name ?? "یک کالا"}، ${rule.when === "qty" ? `از ${num(rule.minQty)} عدد` : rule.when === "member" ? "فقط عضو" : rule.when === "stock" ? `موجودی تا ${num(rule.maxStock)}` : "همیشه"}${rule.start || rule.end ? `، ${rule.start || "…"} تا ${rule.end || "…"}` : ""}`;
}
function Coupons() {
	const coupons = useShop((state) => state.coupons);
	const [code, setCode] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("percent");
	const [value, setValue] = (0, import_react.useState)("10");
	const [min, setMin] = (0, import_react.useState)("200000");
	const [label, setLabel] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3 rounded-3xl border border-line bg-surface p-4",
			onSubmit: (event) => {
				event.preventDefault();
				const result = useShop.getState().addCoupon({
					code,
					kind,
					value: parseMoney(value),
					min: parseMoney(min),
					label: label.trim() || "تخفیف"
				});
				if (!result.ok) {
					setError(result.error);
					return;
				}
				setError("");
				setCode("");
				setLabel("");
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "کد تازه"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "کد",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								dir: "ltr",
								value: code,
								onChange: (event) => setCode(event.target.value.toUpperCase())
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "نوع",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: fieldClass,
								value: kind,
								onChange: (event) => setKind(event.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "percent",
									children: "درصد"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "fixed",
									children: "مبلغ ثابت، تومان"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: kind === "percent" ? "درصد" : "مبلغ",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								inputMode: "numeric",
								value,
								onChange: (event) => setValue(event.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "حداقل خرید",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								inputMode: "numeric",
								value: min,
								onChange: (event) => setMin(event.target.value)
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "شرح کوتاه",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: label,
						onChange: (event) => setLabel(event.target.value)
					})
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-plum",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "ساخت کد"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid gap-2",
			children: coupons.map((coupon) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					dir: "ltr",
					children: coupon.code
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						coupon.label,
						" · ",
						coupon.kind === "percent" ? `${num(coupon.value)}٪` : toman(coupon.value),
						" · از ",
						toman(coupon.min)
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-10 rounded-full border border-line px-3 text-sm",
					onClick: () => useShop.getState().toggleCoupon(coupon.code),
					children: coupon.active ? "فعال، خاموش کن" : "خاموش، روشن کن"
				})]
			}, coupon.code))
		})]
	});
}
function SmsSettings() {
	const [apiKey, setApiKey] = (0, import_react.useState)("");
	const [templateId, setTemplateId] = (0, import_react.useState)("874215");
	const [param, setParam] = (0, import_react.useState)("CONTACTS");
	const [hint, setHint] = (0, import_react.useState)("");
	const [configured, setConfigured] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [testPhone, setTestPhone] = (0, import_react.useState)("");
	const [testMsg, setTestMsg] = (0, import_react.useState)("");
	const [testing, setTesting] = (0, import_react.useState)(false);
	function refresh() {
		return smsStatus().then((status) => {
			setTemplateId(status.templateId || "874215");
			setParam(status.param || "CONTACTS");
			setHint(status.keyHint);
			setConfigured(status.configured);
		});
	}
	(0, import_react.useEffect)(() => {
		refresh();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid max-w-lg gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-4",
			onSubmit: (event) => {
				event.preventDefault();
				if (busy) return;
				setBusy(true);
				setSaved(false);
				saveSms({ data: {
					apiKey,
					templateId,
					param
				} }).then((result) => {
					setBusy(false);
					if (!result.ok) {
						setError(result.error);
						return;
					}
					setError("");
					setSaved(true);
					setApiKey("");
					refresh();
				});
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl",
						children: "درگاه sms.ir"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-2 text-sm font-semibold ${configured ? "text-sea" : "text-plum"}`,
						children: configured ? "وصل است. کد ورود از sms.ir می‌رود." : "وصل نیست. کلید API را ذخیره کن."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-6 text-muted",
						children: "قالب ۸۷۴۲۱۵ پارامتر CONTACTS دارد. کلید به صفحه فروشگاه نمی‌رود."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: hint ? `کلید API، ذخیره شده ${hint}` : "کلید API",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						dir: "ltr",
						type: "password",
						autoComplete: "off",
						value: apiKey,
						placeholder: hint ? "خالی بماند تا کلید قبلی بماند" : "از sms.ir",
						onChange: (event) => setApiKey(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "شناسه قالب",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						dir: "ltr",
						inputMode: "numeric",
						value: templateId,
						onChange: (event) => setTemplateId(event.target.value),
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "نام پارامتر داخل قالب",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						dir: "ltr",
						value: param,
						onChange: (event) => setParam(event.target.value)
					})
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-plum",
					children: error
				}) : null,
				saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-sea",
					children: "ذخیره شد."
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: busy,
					children: busy ? "در حال ذخیره…" : "ذخیره اتصال"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3 rounded-3xl border border-line bg-surface p-4",
			onSubmit: (event) => {
				event.preventDefault();
				if (testing) return;
				setTesting(true);
				setTestMsg("");
				sendTestSms({ data: { phone: testPhone } }).then((result) => {
					setTesting(false);
					setTestMsg(result.ok ? `کد برای ${testPhone} ارسال شد. تا سه دقیقه معتبر است.` : result.error);
				});
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "شماره برای تست",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						dir: "ltr",
						inputMode: "tel",
						placeholder: "0912...",
						value: testPhone,
						onChange: (event) => setTestPhone(event.target.value),
						required: true
					})
				}),
				testMsg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: testMsg
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: testing || !configured,
					children: testing ? "در حال ارسال…" : "ارسال کد آزمایشی"
				})
			]
		})]
	});
}
//#endregion
export { AdminPage as component };
