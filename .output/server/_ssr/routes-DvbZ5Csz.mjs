import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as OPEN_SHOP } from "./types-fBb4w00z.mjs";
import { i as Shell } from "./shell-DuvW8ktV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DvbZ5Csz.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "sr-only",
		children: "پت شاپ سعادت‌آباد"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroPick, {})] });
}
function HeroPick() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative aspect-[16/9] w-full overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/shop/hero-plate.jpg",
				alt: "",
				width: 1280,
				height: 720,
				fetchPriority: "high",
				decoding: "async",
				className: "absolute inset-0 h-full w-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute inset-x-0 top-[5%] z-[1] text-center font-sans text-lg font-semibold text-ink",
				children: "انتخاب کنید"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimalCut, {
				species: "dog",
				src: "/shop/hero-dog.webp",
				box: {
					left: "17.73%",
					top: "12.36%",
					width: "37.11%",
					height: "80%"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimalCut, {
				species: "cat",
				src: "/shop/hero-cat.webp",
				box: {
					left: "49.61%",
					top: "22.78%",
					width: "32.42%",
					height: "69.31%"
				}
			})
		]
	});
}
function AnimalCut({ species, src, box }) {
	const dog = species === "dog";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/shop",
		search: {
			...OPEN_SHOP,
			species
		},
		"aria-label": dog ? "برای سگ" : "برای گربه",
		style: box,
		className: "absolute z-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: "",
			width: dog ? 475 : 415,
			height: dog ? 576 : 499,
			decoding: "async",
			draggable: false,
			className: `pointer-events-none h-full w-full select-none object-fill pet-bob ${dog ? "" : "pet-bob-late"}`
		})
	});
}
//#endregion
export { Home as component };
