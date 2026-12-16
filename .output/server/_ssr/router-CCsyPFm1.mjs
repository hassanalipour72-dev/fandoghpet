import { i as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { n as CATEGORIES } from "./format-DeqFFlzV.mjs";
import { C as useRouter, Z as require_react, _ as Outlet, b as createRootRoute, f as Scripts, g as createRouter, p as HeadContent, v as lazyRouteComponent, w as require_jsx_runtime, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as createServerFn } from "./ssr.mjs";
import { t as CATALOG } from "./catalog-DL2WcfnF.mjs";
import { d as useShop, i as createSsrRpc, n as SHOP_BRANDS, r as SmsProvider } from "./types-Db_wJdnW.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/seo-Cv8AQdHY.js
var SITE = "https://fandoghpet.ir";
function indexed(title, description, path) {
	const url = `${SITE}${path}`;
	return {
		meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				name: "robots",
				content: "index,follow"
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:locale",
				content: "fa_IR"
			},
			{
				property: "og:url",
				content: url
			}
		],
		links: [{
			rel: "canonical",
			href: url
		}]
	};
}
function hidden(title) {
	return { meta: [{ title }, {
		name: "robots",
		content: "noindex,nofollow"
	}] };
}
function publicImage(src) {
	if (!src || src.startsWith("data:")) return `${SITE}/brand/logo-en.png`;
	if (src.startsWith("http://") || src.startsWith("https://")) return src;
	return `${SITE}${src.startsWith("/") ? src : `/${src}`}`;
}
function productLd(product) {
	return {
		"@context": "https://schema.org",
		"@type": "Product",
		name: product.name,
		description: product.blurb,
		image: publicImage(product.image),
		sku: product.id,
		brand: {
			"@type": "Brand",
			name: product.id.startsWith("rc-") ? "Royal Canin" : "Josera"
		},
		offers: {
			"@type": "Offer",
			url: `${SITE}/product/${product.id}`,
			priceCurrency: "IRR",
			price: String(Math.round(product.price * 10)),
			availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
			seller: {
				"@type": "PetStore",
				name: "فندق"
			}
		}
	};
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-CCsyPFm1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RETRY_KEY = "panjeh-recovered";
function message(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return "صفحه یک لحظه قطع شد.";
}
function AppErrorComponent({ error }) {
	(0, import_react.useEffect)(() => {
		try {
			if (window.location.pathname.startsWith("/admin")) return;
			if (sessionStorage.getItem(RETRY_KEY) === "1") return;
			sessionStorage.setItem(RETRY_KEY, "1");
		} catch {
			return;
		}
		window.location.assign("/");
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-bg px-6 text-center font-sans text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-5xl",
				children: "صفحه باز نشد"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-md text-sm text-muted",
				children: message(error)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-6 inline-flex h-12 items-center rounded-full bg-primary px-5 font-semibold text-primary-ink",
				onClick: () => {
					try {
						sessionStorage.removeItem(RETRY_KEY);
					} catch {}
					window.location.assign("/");
				},
				children: "دوباره باز کن"
			})
		] })
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function asFile(input) {
	const record = input && typeof input === "object" ? input : {};
	const list = (value) => Array.isArray(value) ? value : [];
	return {
		overrides: record.overrides && typeof record.overrides === "object" ? record.overrides : {},
		extras: list(record.extras),
		hidden: list(record.hidden).map(String),
		cart: list(record.cart),
		memberId: typeof record.memberId === "string" ? record.memberId : null,
		members: list(record.members),
		orders: list(record.orders),
		coupons: list(record.coupons),
		categories: list(record.categories),
		hiddenCategories: list(record.hiddenCategories).map(String),
		inactiveCategories: list(record.inactiveCategories).map(String),
		reviews: list(record.reviews),
		units: list(record.units).map((item) => String(item).trim()).filter(Boolean),
		priceRules: asRules(record.priceRules)
	};
}
function asRules(value) {
	if (!Array.isArray(value)) return [];
	return value.flatMap((item) => {
		if (!item || typeof item !== "object") return [];
		const row = item;
		if (typeof row.id !== "string" || typeof row.name !== "string") return [];
		const scope = row.scope === "category" || row.scope === "species" || row.scope === "product" ? row.scope : "all";
		const when = row.when === "qty" || row.when === "member" || row.when === "stock" ? row.when : "always";
		const day = (input) => /^\d{4}-\d{2}-\d{2}$/.test(String(input ?? "")) ? String(input) : "";
		return [{
			id: row.id,
			name: row.name.slice(0, 40),
			active: row.active !== false,
			kind: row.kind === "fixed" ? "fixed" : "percent",
			value: Number(row.value) || 0,
			scope,
			category: String(row.category ?? ""),
			species: row.species === "cat" || row.species === "both" ? row.species : "dog",
			productId: String(row.productId ?? ""),
			when,
			minQty: Number(row.minQty) || 2,
			maxStock: Number(row.maxStock) || 1,
			start: day(row.start),
			end: day(row.end)
		}];
	});
}
var loadProductMeta = createServerFn({ method: "GET" }).validator((input) => typeof input === "string" ? input.slice(0, 80) : "").handler(createSsrRpc("f361e14582f589aadfacae985fd10035d592afdac10ee5247332c0027333bc63"));
var loadShop = createServerFn({ method: "GET" }).handler(createSsrRpc("33ea5b6ce84441132d7124960934da453becb4b543e1398d04095b6f47922510"));
var saveShop = createServerFn({ method: "POST" }).validator((input) => asFile(input)).handler(createSsrRpc("c4db432f6daa1e9f2729e623e80ef82a2a8d0c11f96861c2f72534309de041fe"));
var styles_default = "/assets/styles-CShmWbMI.css";
var APP_NAME = "فندق | پت شاپ سعادت‌آباد";
var SUPPORT_PHONE = "+989213942404";
var businessLd = {
	"@context": "https://schema.org",
	"@type": "PetStore",
	name: "فندق",
	alternateName: "Fandogh",
	url: "https://fandoghpet.ir/",
	telephone: SUPPORT_PHONE,
	image: "https://fandoghpet.ir/brand/logo-en.png",
	address: {
		"@type": "PostalAddress",
		streetAddress: "سعادت‌آباد، کوی فراز، شهرک بوعلی، مرکز خرید بوعلی، پلاک ۴۰",
		addressLocality: "تهران",
		addressCountry: "IR"
	},
	contactPoint: {
		"@type": "ContactPoint",
		telephone: SUPPORT_PHONE,
		contactType: "customer support",
		areaServed: "IR",
		availableLanguage: ["fa"]
	},
	sameAs: ["https://instagram.com/fandoghpet.ir"]
};
function withVitrineOff(shop) {
	const mark = "__vitrine-off";
	if ((shop.hidden ?? []).includes(mark)) return shop;
	const overrides = { ...shop.overrides ?? {} };
	const ids = /* @__PURE__ */ new Set([...Object.keys(overrides), ...CATALOG.map((item) => item.id)]);
	for (const id of ids) overrides[id] = {
		...overrides[id],
		active: false
	};
	return {
		...shop,
		overrides,
		extras: (shop.extras ?? []).map((item) => ({
			...item,
			active: false
		})),
		hidden: [...shop.hidden ?? [], mark]
	};
}
function snapshot() {
	const state = useShop.getState();
	return {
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
	};
}
function ShopBoot() {
	(0, import_react.useEffect)(() => {
		let stop = () => void 0;
		Promise.resolve(useShop.persist.rehydrate()).finally(async () => {
			try {
				const orders = useShop.getState().orders ?? [];
				const localId = useShop.getState().memberId;
				const localCart = useShop.getState().cart ?? [];
				let mute = true;
				let timer = 0;
				let last = "";
				const unsub = useShop.subscribe(() => {
					if (mute || !useShop.getState().ready) return;
					window.clearTimeout(timer);
					timer = window.setTimeout(() => {
						const data = snapshot();
						const text = JSON.stringify(data);
						if (text === last) return;
						last = text;
						saveShop({ data }).catch(() => void 0);
					}, 800);
				});
				stop = () => {
					window.clearTimeout(timer);
					unsub();
				};
				const remote = await loadShop();
				const turningOff = Boolean(remote.shop && !(remote.shop.hidden ?? []).includes("__vitrine-off"));
				const shop = remote.shop ? withVitrineOff(remote.shop) : null;
				if (shop) {
					const members = shop.members ?? [];
					useShop.setState({
						...shop,
						members,
						ready: true,
						orders: (shop.orders ?? []).length > 0 ? shop.orders : orders,
						memberId: members.some((member) => member.id === localId) ? localId : null,
						hiddenCategories: shop.hiddenCategories ?? [],
						inactiveCategories: shop.inactiveCategories ?? [],
						units: shop.units ?? [],
						priceRules: shop.priceRules ?? [],
						cart: (localCart.length > 0 ? localCart : shop.cart).map((line) => ({
							productId: line.productId,
							qty: line.qty,
							size: line.size || ""
						}))
					});
					const data = snapshot();
					last = JSON.stringify(data);
					if (turningOff) await saveShop({ data });
				} else {
					useShop.setState({
						ready: true,
						orders
					});
					const data = snapshot();
					last = JSON.stringify(data);
					await saveShop({ data });
				}
				mute = false;
			} catch {
				useShop.setState({ ready: true });
			}
		});
		return () => stop();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
		const register = () => {
			navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => void 0);
		};
		if (document.readyState === "complete") register();
		else window.addEventListener("load", register, { once: true });
	}, []);
	return null;
}
var Route$11 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "فندق، پت شاپ سعادت‌آباد برای سگ و گربه. غذا، لوازم و تشویقی. تلفن پشتیبانی +98 921 394 2404."
			},
			{
				name: "theme-color",
				content: "#e6f2f7"
			},
			{
				name: "mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "فندق"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "default"
			}
		],
		links: [
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "icon",
				type: "image/png",
				href: "/favicon.png"
			},
			{
				rel: "preload",
				href: "/fonts/vazirmatn-arabic-400.woff2",
				as: "font",
				type: "font/woff2",
				crossOrigin: "anonymous"
			},
			{
				rel: "preload",
				href: "/fonts/lalezar-arabic-400.woff2",
				as: "font",
				type: "font/woff2",
				crossOrigin: "anonymous"
			},
			{
				rel: "preload",
				href: "/brand/logo-en.png",
				as: "image",
				fetchpriority: "high"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "sitemap",
				href: "/sitemap.xml"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "fa",
		dir: "rtl",
		className: "max-w-full overflow-x-hidden bg-bg font-sans text-ink antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			dangerouslySetInnerHTML: { __html: JSON.stringify(businessLd) }
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "min-h-screen overflow-x-hidden bg-bg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SmsProvider, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopBoot, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
						position: "top-center",
						dir: "rtl"
					})
				] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
var $$splitComponentImporter$10 = () => import("./routes-BN6UVQNL.mjs");
var Route$10 = createFileRoute("/")({
	head: () => indexed("پت شاپ سعادت‌آباد | فندق", "فندق، پت شاپ سعادت‌آباد برای سگ و گربه. غذا، لوازم و تشویقی. تلفن پشتیبانی +98 921 394 2404.", "/"),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./admin-B6-0cCkH.mjs");
var Route$9 = createFileRoute("/admin")({
	head: () => hidden("مدیریت | فندق"),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./cart-Dy0PA3He.mjs");
var Route$8 = createFileRoute("/cart")({
	head: () => hidden("سبد | فندق"),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./checkout-BgciCjJY.mjs");
var Route$7 = createFileRoute("/checkout")({
	validateSearch: (search) => ({ order: typeof search.order === "string" ? search.order : "" }),
	head: () => hidden("تسویه | فندق"),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./club-DcHuXxQg.mjs");
var Route$6 = createFileRoute("/club")({
	head: () => hidden("باشگاه مشتریان | فندق"),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./orders-0Vr-LY_F.mjs");
var Route$5 = createFileRoute("/orders")({
	head: () => hidden("سفارش‌ها | فندق"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./profile-BypzJtaq.mjs");
var Route$4 = createFileRoute("/profile")({
	head: () => hidden("پروفایل | فندق"),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./register-paqnlvib.mjs");
var Route$3 = createFileRoute("/register")({
	head: () => hidden("ورود | فندق"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./shop-BTs8FXcJ.mjs");
var Route$2 = createFileRoute("/shop")({
	validateSearch: (search) => {
		const species = search.species === "dog" || search.species === "cat" ? search.species : "all";
		const cat = search.cat === "all" || CATEGORIES.some((item) => item.id === search.cat) || typeof search.cat === "string" && /^c[a-z0-9]+$/.test(search.cat) ? search.cat : "all";
		return {
			q: typeof search.q === "string" ? search.q.slice(0, 40) : "",
			species,
			cat,
			brand: SHOP_BRANDS.includes(search.brand) ? search.brand : "all"
		};
	},
	head: ({ match }) => {
		const species = match.search.species;
		const open = !match.search.q && match.search.cat === "all" && match.search.brand === "all";
		const meta = indexed(species === "dog" ? "کالاهای سگ | پت شاپ سعادت‌آباد" : species === "cat" ? "کالاهای گربه | پت شاپ سعادت‌آباد" : "فروشگاه سگ و گربه | فندق", species === "dog" ? "خرید کالای سگ از فندق در سعادت‌آباد تهران." : species === "cat" ? "خرید کالای گربه از فندق در سعادت‌آباد تهران." : "فروشگاه فندق برای سگ و گربه در سعادت‌آباد.", species === "all" ? "/shop?species=all&cat=all" : `/shop?species=${species}&cat=all`);
		if (!open) meta.meta = meta.meta.map((item) => "name" in item && item.name === "robots" ? {
			...item,
			content: "noindex,follow"
		} : item);
		return meta;
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./signup-BWdCzClN.mjs");
var Route$1 = createFileRoute("/signup")({
	head: () => hidden("ثبت‌نام | فندق"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./product._id-JKshD-ak.mjs");
var Route = createFileRoute("/product/$id")({
	loader: ({ params }) => loadProductMeta({ data: params.id }),
	head: ({ loaderData }) => {
		if (!loaderData) return indexed("کالا | فندق", "این کالا در فروشگاه فندق نیست.", "/shop?species=all&cat=all");
		return {
			...indexed(`${loaderData.name} | فندق`, loaderData.blurb || `${loaderData.name} در پت شاپ فندق، سعادت‌آباد.`, `/product/${loaderData.id}`),
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify(productLd(loaderData))
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$10.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$11
	}),
	AdminRoute: Route$9.update({
		id: "/admin",
		path: "/admin",
		getParentRoute: () => Route$11
	}),
	CartRoute: Route$8.update({
		id: "/cart",
		path: "/cart",
		getParentRoute: () => Route$11
	}),
	CheckoutRoute: Route$7.update({
		id: "/checkout",
		path: "/checkout",
		getParentRoute: () => Route$11
	}),
	ClubRoute: Route$6.update({
		id: "/club",
		path: "/club",
		getParentRoute: () => Route$11
	}),
	OrdersRoute: Route$5.update({
		id: "/orders",
		path: "/orders",
		getParentRoute: () => Route$11
	}),
	ProfileRoute: Route$4.update({
		id: "/profile",
		path: "/profile",
		getParentRoute: () => Route$11
	}),
	RegisterRoute: Route$3.update({
		id: "/register",
		path: "/register",
		getParentRoute: () => Route$11
	}),
	ShopRoute: Route$2.update({
		id: "/shop",
		path: "/shop",
		getParentRoute: () => Route$11
	}),
	SignupRoute: Route$1.update({
		id: "/signup",
		path: "/signup",
		getParentRoute: () => Route$11
	}),
	ProductIdRoute: Route.update({
		id: "/product/$id",
		path: "/product/$id",
		getParentRoute: () => Route$11
	})
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function Missing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-bg px-6 text-center font-sans text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-5xl",
				children: "این‌جا چیزی نیست"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "صفحه را پیدا نکردیم."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-6 inline-flex h-12 items-center rounded-full bg-primary px-5 font-semibold text-primary-ink",
				children: "برگرد به فندق"
			})
		] })
	});
}
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		defaultNotFoundComponent: Missing,
		scrollRestoration: true
	});
}
//#endregion
export { Route$7 as i, Route as n, Route$2 as r, router_exports as t };
