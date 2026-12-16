import { i as __toESM } from "../_runtime.mjs";
import { C as validMobile, S as toman, T as wordCount, b as sizePrice, h as num, m as normalizePhone, n as CATEGORIES, t as BASE_UNITS, u as forSale, y as pricedSizes } from "./format-DeqFFlzV.mjs";
import { Z as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as mergeProducts, n as SEED_COUPONS, r as SEED_MEMBERS, t as CATALOG } from "./catalog-BnIPdK4b.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/types-C_KWq3PS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function asRecord(input) {
	return input && typeof input === "object" ? input : {};
}
var currentLogin = createServerFn({ method: "GET" }).handler(createSsrRpc("1cfcb7738d1cc54d65d7a3251401d4dad53af10584b70481cf7ed8d77adb94a4"));
var requestOtp = createServerFn({ method: "POST" }).validator((input) => ({ phone: String(asRecord(input).phone ?? "") })).handler(createSsrRpc("4d3de629962fbc022d6dd469638d9997e80584631cde486af0cd66c089f12aa1"));
var verifyOtp = createServerFn({ method: "POST" }).validator((input) => {
	const record = asRecord(input);
	return {
		phone: String(record.phone ?? ""),
		code: String(record.code ?? "")
	};
}).handler(createSsrRpc("2ef9995dfaf60a498c3f1417cafcd86a5a456ae4c1bba7ded1efe21f1cb84908"));
var logoutSms = createServerFn({ method: "POST" }).handler(createSsrRpc("766fa34c5cc81fe89a37b38ad71abc8911cbf03a7f26083e5562180b344876dd"));
var smsStatus = createServerFn({ method: "GET" }).handler(createSsrRpc("414c109e978c4e043d772a094f4cbbce1598eb927259628e4295d638158e711b"));
var saveSms = createServerFn({ method: "POST" }).validator((input) => {
	const record = asRecord(input);
	return {
		apiKey: String(record.apiKey ?? ""),
		templateId: String(record.templateId ?? ""),
		param: String(record.param ?? "CODE")
	};
}).handler(createSsrRpc("770d8f0b72f59f10d968a6284ee229cf4f55c4718fa81d383deaa3d3d11e0085"));
var sendTestSms = createServerFn({ method: "POST" }).validator((input) => ({ phone: String(asRecord(input).phone ?? "") })).handler(createSsrRpc("b7e41f652228da2d106d7957aeda1afc32cb2fdad9e6a4656bfe99a99b3469ff"));
var SmsContext = (0, import_react.createContext)(null);
var KEY = "fandogh-phone";
function SmsProvider({ children }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [phone, setPhone] = (0, import_react.useState)(null);
	const refresh = (0, import_react.useCallback)(async () => {
		let saved = null;
		try {
			saved = localStorage.getItem(KEY);
		} catch {
			saved = null;
		}
		try {
			const next = (await currentLogin()).phone || saved;
			if (next) try {
				localStorage.setItem(KEY, next);
			} catch {}
			setPhone(next);
		} catch {
			setPhone(saved);
		} finally {
			setReady(true);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		refresh();
	}, [refresh]);
	const signIn = (0, import_react.useCallback)((next) => {
		try {
			localStorage.setItem(KEY, next);
		} catch {}
		setPhone(next);
	}, []);
	const logout = (0, import_react.useCallback)(async () => {
		await logoutSms();
		try {
			localStorage.removeItem(KEY);
		} catch {}
		setPhone(null);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmsContext.Provider, {
		value: {
			ready,
			phone,
			refresh,
			signIn,
			logout
		},
		children
	});
}
function useSmsSession() {
	const value = (0, import_react.useContext)(SmsContext);
	if (!value) throw new Error("SmsProvider لازم است");
	return value;
}
var TIERS = [
	{
		name: "دوست",
		min: 0,
		perk: "پیگیری سفارش و جمع شدن امتیاز"
	},
	{
		name: "همراه",
		min: 200,
		perk: "ارسال رایگان برای خرید بالای ۴۰۰ هزار تومان"
	},
	{
		name: "خانواده",
		min: 600,
		perk: "پنج درصد تخفیف همیشگی کالاهای بهداشتی"
	},
	{
		name: "طلایی",
		min: 1500,
		perk: "اولویت آماده‌سازی، قبل از بقیه سفارش‌ها"
	}
];
var POINTS_STEP = 1e4;
var SHIP_FEE = 45e3;
function dayKey(now) {
	const date = new Date(now);
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${date.getFullYear()}-${month}-${day}`;
}
function ruleMatches(rule, product, qty, member, day) {
	if (!rule.active) return false;
	if (rule.start && day < rule.start) return false;
	if (rule.end && day > rule.end) return false;
	if (rule.scope === "category" && product.category !== rule.category) return false;
	if (rule.scope === "species" && rule.species !== "both" && product.species !== "both" && product.species !== rule.species) return false;
	if (rule.scope === "product" && product.id !== rule.productId) return false;
	if (rule.when === "qty" && qty < Math.max(2, rule.minQty)) return false;
	if (rule.when === "member" && !member) return false;
	if (rule.when === "stock" && !(product.stock > 0 && product.stock <= Math.max(1, rule.maxStock))) return false;
	return true;
}
function dynamicPrice(product, size = "", rules = [], ctx = {}) {
	const base = sizePrice(product, size);
	if (base <= 0) return {
		base,
		price: 0,
		name: ""
	};
	const qty = ctx.qty ?? 1;
	const day = dayKey(ctx.now ?? Date.now());
	let price = base;
	let name = "";
	for (const rule of rules) {
		if (!ruleMatches(rule, product, qty, Boolean(ctx.member), day)) continue;
		const next = rule.kind === "percent" ? Math.round(base * (1 - Math.min(90, Math.max(0, rule.value)) / 100)) : Math.max(0, base - Math.max(0, rule.value));
		if (next < price) {
			price = next;
			name = rule.name;
		}
	}
	return {
		base,
		price,
		name
	};
}
function quote(input) {
	const unit = (line) => dynamicPrice(line.product, line.size, input.rules ?? [], {
		qty: line.qty,
		member: input.member
	}).price;
	const subtotal = input.lines.reduce((sum, line) => sum + unit(line) * line.qty, 0);
	const careSubtotal = input.lines.filter((line) => line.product.category === "care").reduce((sum, line) => sum + unit(line) * line.qty, 0);
	const familyMin = TIERS.find((tier) => tier.name === "خانواده")?.min ?? 600;
	const companionMin = TIERS.find((tier) => tier.name === "همراه")?.min ?? 200;
	let tierOff = input.tierMin >= familyMin ? Math.round(careSubtotal * .05) : 0;
	let couponOff = 0;
	if (input.coupon && subtotal >= input.coupon.min) couponOff = input.coupon.kind === "percent" ? Math.round(subtotal * (input.coupon.value / 100)) : input.coupon.value;
	if (tierOff > subtotal) tierOff = subtotal;
	if (tierOff + couponOff > subtotal) couponOff = subtotal - tierOff;
	const after = Math.max(0, subtotal - tierOff - couponOff);
	const maxPointValue = Math.floor(after / 2);
	const affordable = Math.min(input.pointsBalance, Math.floor(maxPointValue / 500));
	const pointsSpent = input.usePoints ? Math.max(0, affordable) : 0;
	const pointsOff = pointsSpent * 500;
	const merchandise = Math.max(0, after - pointsOff);
	const freeShip = subtotal > 0 && (subtotal >= 7e5 || input.tierMin >= companionMin && subtotal >= 4e5);
	const shipping = subtotal === 0 || freeShip ? 0 : SHIP_FEE;
	return {
		subtotal,
		tierOff,
		couponOff,
		pointsSpent,
		pointsOff,
		shipping,
		discount: tierOff + couponOff + pointsOff,
		total: merchandise + shipping,
		pointsEarned: Math.floor(merchandise / POINTS_STEP),
		freeShip
	};
}
function memoryStorage() {
	const bag = /* @__PURE__ */ new Map();
	return {
		getItem: (key) => bag.get(key) ?? null,
		setItem: (key, value) => {
			bag.set(key, value);
		},
		removeItem: (key) => {
			bag.delete(key);
		}
	};
}
function shiftStock(overrides, extras, productId, delta) {
	const extraIndex = extras.findIndex((product) => product.id === productId);
	if (extraIndex >= 0) {
		const extra = extras[extraIndex];
		if (!extra) return;
		extras[extraIndex] = {
			...extra,
			stock: Math.max(0, extra.stock + delta)
		};
		return;
	}
	const base = CATALOG.find((product) => product.id === productId);
	if (!base) return;
	const current = overrides[productId]?.stock ?? base.stock;
	overrides[productId] = {
		...overrides[productId],
		stock: Math.max(0, current + delta)
	};
}
var useShop = create()(persist((set, get) => ({
	ready: false,
	overrides: {},
	extras: [],
	hidden: [],
	cart: [],
	memberId: null,
	members: SEED_MEMBERS,
	orders: [],
	coupons: SEED_COUPONS,
	categories: [],
	hiddenCategories: [],
	inactiveCategories: [],
	reviews: [],
	units: [],
	priceRules: [],
	pin: "",
	unlocked: false,
	addToCart: (productId, qty = 1, size = "") => {
		const product = mergeProducts(get().overrides, get().extras, get().hidden).find((item) => item.id === productId && forSale(item));
		const offered = product ? pricedSizes(product) : [];
		const picked = offered.length ? offered.includes(size) ? size : offered[0] : "";
		if (!product || product.stock <= 0 || qty <= 0) return false;
		if ((product.sizes?.length ?? 0) > 0 && !picked) return false;
		const cart = get().cart;
		const line = cart.find((item) => item.productId === productId && item.size === picked);
		const next = Math.min(product.stock, (line?.qty ?? 0) + qty);
		if (line && next === line.qty) return false;
		set({ cart: line ? cart.map((item) => item.productId === productId && item.size === picked ? {
			...item,
			qty: next
		} : item) : [...cart, {
			productId,
			qty: next,
			size: picked
		}] });
		return true;
	},
	setQty: (productId, qty, size = "") => {
		const drop = (item) => !(item.productId === productId && item.size === size);
		if (qty <= 0) {
			set({ cart: get().cart.filter(drop) });
			return;
		}
		const product = mergeProducts(get().overrides, get().extras, get().hidden).find((item) => item.id === productId);
		if (!product) return;
		const next = Math.min(product.stock, qty);
		if (next <= 0) {
			set({ cart: get().cart.filter(drop) });
			return;
		}
		const cart = get().cart;
		set({ cart: cart.some((item) => item.productId === productId && item.size === size) ? cart.map((item) => item.productId === productId && item.size === size ? {
			...item,
			qty: next
		} : item) : [...cart, {
			productId,
			qty: next,
			size
		}] });
	},
	clearCart: () => set({ cart: [] }),
	joinClub: (name, phone, profile) => {
		const cleanName = name.trim();
		const cleanPhone = normalizePhone(phone);
		if (cleanName.length < 2) return {
			ok: false,
			error: "نام را بنویس."
		};
		if (!validMobile(cleanPhone)) return {
			ok: false,
			error: "موبایل را مثل ۰۹۱۲۱۲۳۴۵۶۷ بنویس."
		};
		const extra = {
			...profile?.email?.trim() ? { email: profile.email.trim() } : {},
			...profile?.birth?.trim() ? { birth: profile.birth.trim() } : {},
			...profile?.province?.trim() ? { province: profile.province.trim() } : {},
			...profile?.city?.trim() ? { city: profile.city.trim() } : {},
			...profile?.nationalId?.trim() ? { nationalId: profile.nationalId.trim() } : {},
			...profile?.address?.trim() ? { address: profile.address.trim() } : {},
			...profile?.ownerGender ? { ownerGender: profile.ownerGender } : {},
			...profile?.petName?.trim() ? { petName: profile.petName.trim() } : {},
			...profile?.petSpecies ? { petSpecies: profile.petSpecies } : {},
			...profile?.breed?.trim() ? { breed: profile.breed.trim() } : {},
			...profile?.petAge?.trim() ? { petAge: profile.petAge.trim() } : {},
			...profile?.petBirth?.trim() ? { petBirth: profile.petBirth.trim() } : {},
			...profile?.petGender ? { petGender: profile.petGender } : {}
		};
		const members = get().members;
		const existing = members.find((member) => member.phone === cleanPhone);
		if (!existing) {
			const member = {
				id: `m-${Date.now().toString(36)}`,
				name: cleanName,
				phone: cleanPhone,
				points: 0,
				joinedAt: (/* @__PURE__ */ new Date()).toISOString(),
				...extra,
				you: true
			};
			set({
				members: [...members.map((item) => ({
					...item,
					you: false
				})), member],
				memberId: member.id
			});
			return { ok: true };
		}
		set({
			members: members.map((item) => item.id === existing.id ? {
				...item,
				name: cleanName,
				...extra,
				you: true
			} : {
				...item,
				you: false
			}),
			memberId: existing.id
		});
		return { ok: true };
	},
	placeOrder: (input) => {
		const name = input.name.trim();
		const phone = normalizePhone(input.phone);
		const address = input.address.trim();
		if (name.length < 2) return {
			ok: false,
			error: "نام را بنویس."
		};
		if (!validMobile(phone)) return {
			ok: false,
			error: "شماره موبایل را درست بنویس. مثل ۰۹۱۲۱۲۳۴۵۶۷"
		};
		if (address.length < 10) return {
			ok: false,
			error: "آدرس را کامل‌تر بنویس تا سفارش گم نشود."
		};
		const state = get();
		const products = mergeProducts(state.overrides, state.extras, state.hidden);
		for (const line of state.cart) {
			const product = products.find((item) => item.id === line.productId);
			if (product && forSale(product) && line.qty > product.stock) return {
				ok: false,
				error: `از «${product.name}» فقط ${num(product.stock)} عدد مانده.`
			};
		}
		const lines = state.cart.flatMap((line) => {
			const product = products.find((item) => item.id === line.productId && forSale(item));
			if (!product) return [];
			const qty = Math.min(line.qty, product.stock);
			if (qty <= 0) return [];
			return [{
				product,
				qty,
				size: line.size || ""
			}];
		});
		if (lines.length === 0) return {
			ok: false,
			error: "سبد خالی است یا کالا ناموجود شده."
		};
		let members = state.members.map((member) => ({ ...member }));
		let member = state.memberId ? members.find((item) => item.id === state.memberId) ?? null : null;
		if (!member && input.join) member = members.find((item) => item.phone === phone) ?? null;
		if (!member && input.join) {
			member = {
				id: `m-${Date.now().toString(36)}`,
				name,
				phone,
				points: 0,
				joinedAt: (/* @__PURE__ */ new Date()).toISOString(),
				you: true
			};
			members = [...members, member];
		}
		const code = input.couponCode.trim();
		let coupon = null;
		if (code) {
			coupon = state.coupons.find((item) => item.active && item.code.toLowerCase() === code.toLowerCase()) ?? null;
			if (!coupon) return {
				ok: false,
				error: "این کد تخفیف درست نیست."
			};
		}
		const buyer = Boolean(member);
		const subtotal = lines.reduce((sum, line) => sum + dynamicPrice(line.product, line.size, state.priceRules, {
			qty: line.qty,
			member: buyer
		}).price * line.qty, 0);
		if (coupon && subtotal < coupon.min) return {
			ok: false,
			error: `این کد برای خرید بالای ${toman(coupon.min)} است.`
		};
		const priced = quote({
			lines,
			coupon,
			tierMin: 0,
			pointsBalance: 0,
			usePoints: false,
			rules: state.priceRules,
			member: buyer
		});
		const overrides = { ...state.overrides };
		const extras = state.extras.map((product) => ({ ...product }));
		for (const line of lines) shiftStock(overrides, extras, line.product.id, -line.qty);
		let memberId = state.memberId;
		if (member) {
			const memberIdNow = member.id;
			members = members.map((item) => item.id === memberIdNow ? {
				...item,
				name,
				phone,
				you: true
			} : {
				...item,
				you: false
			});
			memberId = memberIdNow;
		}
		const order = {
			id: `PJ-${Date.now().toString(36).toUpperCase()}`,
			items: lines.map((line) => ({
				productId: line.product.id,
				name: line.product.name,
				price: dynamicPrice(line.product, line.size, state.priceRules, {
					qty: line.qty,
					member: buyer
				}).price,
				qty: line.qty,
				size: line.size,
				image: line.product.image
			})),
			subtotal: priced.subtotal,
			discount: priced.discount,
			pointsSpent: 0,
			pointsEarned: 0,
			welcomePoints: 0,
			total: priced.total,
			name,
			phone,
			address,
			note: input.note.trim(),
			pay: "online",
			coupon: coupon?.code,
			status: "new",
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			mine: true
		};
		set({
			overrides,
			extras,
			members,
			memberId,
			orders: [order, ...state.orders],
			cart: []
		});
		return {
			ok: true,
			id: order.id
		};
	},
	setStatus: (id, status) => {
		const order = get().orders.find((item) => item.id === id);
		if (!order || order.status === status) return;
		const overrides = { ...get().overrides };
		const extras = get().extras.map((product) => ({ ...product }));
		const leavingCancel = order.status === "cancelled" && status !== "cancelled";
		const enteringCancel = order.status !== "cancelled" && status === "cancelled";
		if (leavingCancel || enteringCancel) {
			const delta = enteringCancel ? 1 : -1;
			for (const item of order.items) shiftStock(overrides, extras, item.productId, delta * item.qty);
		}
		set({
			overrides,
			extras,
			orders: get().orders.map((item) => item.id === id ? {
				...item,
				status
			} : item)
		});
	},
	patchProduct: (id, patch) => {
		if (get().extras.some((product) => product.id === id)) {
			set({ extras: get().extras.map((product) => product.id === id ? {
				...product,
				...patch,
				id
			} : product) });
			return;
		}
		if (!CATALOG.some((product) => product.id === id)) return;
		set({ overrides: {
			...get().overrides,
			[id]: {
				...get().overrides[id],
				...patch
			}
		} });
	},
	addProduct: (input) => {
		const id = `x-${Date.now().toString(36)}`;
		set({ extras: [...get().extras, {
			...input,
			id
		}] });
		return id;
	},
	removeProduct: (id) => {
		set({
			hidden: get().hidden.includes(id) ? get().hidden : [...get().hidden, id],
			cart: get().cart.filter((line) => line.productId !== id)
		});
	},
	addCategory: (label, species) => {
		const name = label.trim();
		if (name.length < 2) return {
			ok: false,
			error: "نام دسته کوتاه است."
		};
		if (species !== "dog" && species !== "cat" && species !== "both") return {
			ok: false,
			error: "حیوان را انتخاب کن."
		};
		const same = get().categories.some((item) => item.label === name && item.species === species);
		const builtIn = species === "both" && CATEGORIES.some((item) => item.label === name);
		if (same || builtIn) return {
			ok: false,
			error: "این دسته برای همین حیوان هست."
		};
		const id = `c${Date.now().toString(36)}`;
		set({ categories: [...get().categories, {
			id,
			label: name,
			species
		}] });
		return { ok: true };
	},
	removeCategory: (id) => {
		const inactiveCategories = get().inactiveCategories.filter((item) => item !== id);
		if (get().categories.some((item) => item.id === id)) {
			set({
				categories: get().categories.filter((item) => item.id !== id),
				inactiveCategories
			});
			return;
		}
		if (get().hiddenCategories.includes(id)) {
			set({ inactiveCategories });
			return;
		}
		set({
			hiddenCategories: [...get().hiddenCategories, id],
			inactiveCategories
		});
	},
	setCategoryActive: (id, active) => {
		const current = get().inactiveCategories;
		const off = current.includes(id);
		if (active && off) set({ inactiveCategories: current.filter((item) => item !== id) });
		if (!active && !off) set({ inactiveCategories: [...current, id] });
	},
	addReview: (productId, text) => {
		const member = get().members.find((item) => item.id === get().memberId);
		if (!member) return {
			ok: false,
			error: "اول در باشگاه وارد شو."
		};
		const words = wordCount(text);
		if (words < 1) return {
			ok: false,
			error: "نظر را بنویس."
		};
		if (words > 1e3) return {
			ok: false,
			error: "نظر حداکثر ۱۰۰۰ کلمه است."
		};
		const clean = text.trim();
		const current = get().reviews.find((item) => item.productId === productId && item.memberId === member.id);
		if (current) {
			set({ reviews: get().reviews.map((item) => item.id === current.id ? {
				...item,
				text: clean
			} : item) });
			return { ok: true };
		}
		set({ reviews: [{
			id: `r${Date.now().toString(36)}`,
			productId,
			memberId: member.id,
			name: member.name,
			text: clean,
			photo: "",
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		}, ...get().reviews] });
		return { ok: true };
	},
	setReviewPhoto: (id, photo) => {
		const memberId = get().memberId;
		if (!get().reviews.find((item) => item.id === id && item.memberId === memberId)) return {
			ok: false,
			error: "این نظر مال تو نیست."
		};
		set({ reviews: get().reviews.map((item) => item.id === id ? {
			...item,
			photo
		} : item) });
		return { ok: true };
	},
	setPoints: (id, points) => {
		set({ members: get().members.map((member) => member.id === id ? {
			...member,
			points: Math.max(0, Math.round(points))
		} : member) });
	},
	updateProfile: (id, patch) => {
		if (!get().members.some((member) => member.id === id)) return {
			ok: false,
			error: "عضو پیدا نشد."
		};
		if (patch.name !== void 0) {
			const parts = patch.name.trim().split(/\s+/);
			if (parts.length < 2 || parts.some((part) => part.length < 2)) return {
				ok: false,
				error: "نام و نام خانوادگی را در یک کادر بنویس."
			};
		}
		const next = patch.name ? {
			...patch,
			name: patch.name.trim()
		} : patch;
		set({
			memberId: id,
			members: get().members.map((member) => member.id === id ? {
				...member,
				...next
			} : member)
		});
		return { ok: true };
	},
	addCoupon: (coupon) => {
		const code = coupon.code.trim().toUpperCase();
		if (!/^[A-Z0-9]{3,12}$/.test(code)) return {
			ok: false,
			error: "کد فقط حروف انگلیسی و عدد، بین ۳ تا ۱۲ حرف."
		};
		if (get().coupons.some((item) => item.code.toUpperCase() === code)) return {
			ok: false,
			error: "این کد از قبل هست."
		};
		if (coupon.value <= 0) return {
			ok: false,
			error: "مقدار تخفیف را بنویس."
		};
		set({ coupons: [...get().coupons, {
			...coupon,
			code,
			active: true
		}] });
		return { ok: true };
	},
	toggleCoupon: (code) => {
		set({ coupons: get().coupons.map((coupon) => coupon.code === code ? {
			...coupon,
			active: !coupon.active
		} : coupon) });
	},
	addUnit: (label) => {
		const name = label.trim().replace(/\s+/g, " ");
		if (name.length < 2 || name.length > 24) return {
			ok: false,
			error: "نام واحد را کوتاه و روشن بنویس."
		};
		if (BASE_UNITS.includes(name) || get().units.includes(name)) return {
			ok: false,
			error: "این واحد هست."
		};
		set({ units: [...get().units, name] });
		return { ok: true };
	},
	addPriceRule: (rule) => {
		const name = rule.name.trim();
		if (name.length < 2) return {
			ok: false,
			error: "برای قاعده یک نام بگذار."
		};
		if (rule.kind === "percent" && (rule.value < 1 || rule.value > 90)) return {
			ok: false,
			error: "درصد تخفیف بین ۱ تا ۹۰ باشد."
		};
		if (rule.kind === "fixed" && rule.value < 1e3) return {
			ok: false,
			error: "مبلغ تخفیف را به تومان بنویس."
		};
		if (rule.scope === "product" && !rule.productId) return {
			ok: false,
			error: "کالا را انتخاب کن."
		};
		if (rule.start && rule.end && rule.start > rule.end) return {
			ok: false,
			error: "تاریخ شروع بعد از پایان است."
		};
		set({ priceRules: [...get().priceRules, {
			...rule,
			name,
			id: `p-${Date.now().toString(36)}`,
			active: true
		}] });
		return { ok: true };
	},
	togglePriceRule: (id) => {
		set({ priceRules: get().priceRules.map((rule) => rule.id === id ? {
			...rule,
			active: !rule.active
		} : rule) });
	},
	removePriceRule: (id) => {
		set({ priceRules: get().priceRules.filter((rule) => rule.id !== id) });
	},
	unlock: () => {
		set({ unlocked: true });
		return true;
	},
	lock: () => set({ unlocked: false }),
	changePin: () => ({
		ok: false,
		error: "رمز روی سرور عوض می‌شود."
	})
}), {
	name: "fandogh-shop-v2",
	storage: createJSONStorage(() => typeof window === "undefined" ? memoryStorage() : localStorage),
	skipHydration: true,
	partialize: (state) => ({
		overrides: state.overrides,
		extras: state.extras,
		hidden: state.hidden,
		cart: state.cart,
		memberId: state.memberId,
		members: state.members,
		orders: state.orders,
		coupons: state.coupons,
		categories: state.categories,
		hiddenCategories: state.hiddenCategories,
		inactiveCategories: state.inactiveCategories,
		reviews: state.reviews,
		units: state.units,
		priceRules: state.priceRules
	}),
	merge: (persisted, current) => {
		const saved = persisted && typeof persisted === "object" ? persisted : {};
		return {
			...current,
			...saved,
			overrides: saved.overrides ?? {},
			extras: saved.extras ?? [],
			hidden: saved.hidden ?? [],
			cart: (saved.cart ?? []).map((line) => ({
				...line,
				size: line.size || ""
			})),
			members: saved.members ?? current.members,
			orders: saved.orders ?? [],
			coupons: saved.coupons ?? [],
			categories: saved.categories ?? [],
			hiddenCategories: saved.hiddenCategories ?? [],
			inactiveCategories: saved.inactiveCategories ?? [],
			reviews: saved.reviews ?? [],
			units: saved.units ?? [],
			priceRules: saved.priceRules ?? [],
			ready: false,
			unlocked: false
		};
	}
}));
var SHOP_BRANDS = [
	"josera",
	"royal",
	"nulo",
	"shayer",
	"pablo",
	"gourmet",
	"winston",
	"wanpy",
	"persa",
	"reflex",
	"whiskas",
	"petopia",
	"catmat",
	"meocat"
];
var OPEN_SHOP = {
	q: "",
	species: "all",
	cat: "all",
	brand: "all"
};
//#endregion
export { dynamicPrice as a, saveSms as c, useShop as d, useSmsSession as f, createSsrRpc as i, sendTestSms as l, SHOP_BRANDS as n, quote as o, verifyOtp as p, SmsProvider as r, requestOtp as s, OPEN_SHOP as t, smsStatus as u };
