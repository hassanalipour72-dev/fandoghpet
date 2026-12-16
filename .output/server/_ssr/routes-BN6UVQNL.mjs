import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as OPEN_SHOP } from "./types-Db_wJdnW.mjs";
import { i as Shell } from "./shell-Du37bidB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BN6UVQNL.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "sr-only",
		children: "پت شاپ سعادت‌آباد"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroPick, {})] });
}
function HeroPick() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "hero-stage",
		dir: "ltr",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/shop/hero-plate.jpg",
				alt: "",
				width: 640,
				height: 360,
				fetchPriority: "high",
				decoding: "async",
				className: "absolute inset-0 h-full w-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute inset-x-0 top-[6%] z-[1] text-center font-sans text-lg font-semibold text-ink",
				children: "انتخاب کنید"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimalCut, {
				species: "dog",
				src: "/shop/hero-dog.webp"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimalCut, {
				species: "cat",
				src: "/shop/hero-cat.webp"
			})
		]
	});
}
function AnimalCut({ species, src }) {
	const dog = species === "dog";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/shop",
		search: {
			...OPEN_SHOP,
			species
		},
		"aria-label": dog ? "برای سگ" : "برای گربه",
		className: `hero-pick ${dog ? "hero-dog" : "hero-cat"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: "",
			width: 240,
			height: 290,
			decoding: "async",
			draggable: false,
			className: `pointer-events-none select-none pet-bob ${dog ? "" : "pet-bob-late"}`
		})
	});
}
//#endregion
export { Home as component };
