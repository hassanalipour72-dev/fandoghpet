globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, c as serve, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, s as NodeResponse, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { existsSync, promises, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"5a6-7ZvydS4eyHLW4OBi2mas9vwblVk\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 1446,
		"path": "../public/apple-touch-icon.png"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"639-CD+dG+HSIkfLB0aXw93vLWkQUQ0\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 1593,
		"path": "../public/favicon.png"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"196-hHJm7L1cfFg2t/EAeauU44j5kGs\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 406,
		"path": "../public/favicon.svg"
	},
	"/og.jpg": {
		"type": "image/jpeg",
		"etag": "\"b5ae-YjnYYigWBbkUMjRdt11Gq4vW2eo\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 46510,
		"path": "../public/og.jpg"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"192-4NB45dBEmGmYfhOMlXNQTiPFEJM\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 402,
		"path": "../public/sitemap.xml"
	},
	"/__grok/icon-180.png": {
		"type": "image/png",
		"etag": "\"5a6-7ZvydS4eyHLW4OBi2mas9vwblVk\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 1446,
		"path": "../public/__grok/icon-180.png"
	},
	"/assets/admin-BydSZ3Mm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4b4-3yZf3+WD5zXoy+tvyPExjW+hrCw\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 42164,
		"path": "../public/assets/admin-BydSZ3Mm.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"d3-lurnYA8DagojA+Af0ljhPDBoYmY\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 211,
		"path": "../public/robots.txt"
	},
	"/assets/cart-DCINGmJZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f07-xxR32DnwsdUGcojsRU1c1Ghd/rA\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 3847,
		"path": "../public/assets/cart-DCINGmJZ.js"
	},
	"/assets/club-1ATkVPX9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ec8-UXgQc/4ahOz+HmktEe57wxBDwlQ\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 3784,
		"path": "../public/assets/club-1ATkVPX9.js"
	},
	"/assets/api-BjyQnrgI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cf-sGodI2gW19sg+1cN/51PCTmBqC4\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 463,
		"path": "../public/assets/api-BjyQnrgI.js"
	},
	"/assets/index-BmZvhn4B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6558d-84Z7P6UFZnkdSbyfpn5KBZ1z1oQ\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 415117,
		"path": "../public/assets/index-BmZvhn4B.js"
	},
	"/assets/media-DYB6pwOy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b-1L4m3jr/u/it/nHfYTQYvodeF7Y\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 779,
		"path": "../public/assets/media-DYB6pwOy.js"
	},
	"/assets/checkout-DqWy8lhC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2420-sAU7YANcsklOtu4w7LwBYy1yYrs\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 9248,
		"path": "../public/assets/checkout-DqWy8lhC.js"
	},
	"/assets/preload-helper-CDmbAaJf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1814-5xEM8b5ttkqRaGY1gIOlDORqrBw\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 6164,
		"path": "../public/assets/preload-helper-CDmbAaJf.js"
	},
	"/assets/product-card-O7iCXwaZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bfb-dE4E0uYVZ8zmFm9cRSCs1dAdeoE\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 3067,
		"path": "../public/assets/product-card-O7iCXwaZ.js"
	},
	"/assets/orders-jmkwH_Iv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"971-MM+NbBRiLVOplaf5Cf60268uB3Y\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 2417,
		"path": "../public/assets/orders-jmkwH_Iv.js"
	},
	"/assets/product._id-94x6HwBi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"188f-gTLaXu0eS56ek3A+6K5pOoRyMsI\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 6287,
		"path": "../public/assets/product._id-94x6HwBi.js"
	},
	"/assets/profile-gyt5BMjL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3032-pOtrsDsjCSjwzhcYhw2ANl2ZJ8s\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 12338,
		"path": "../public/assets/profile-gyt5BMjL.js"
	},
	"/assets/register-BZL7qJQc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1054-etPlV340wI0ORG4RruL+P5fkze0\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 4180,
		"path": "../public/assets/register-BZL7qJQc.js"
	},
	"/assets/routes-WRO5Osm4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"493-WG5Uk4cvAVG+BFgu5BwBgm517Lw\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 1171,
		"path": "../public/assets/routes-WRO5Osm4.js"
	},
	"/assets/shamsi-Bbu4yFwL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"468-qR0CfR2ib0pjY4f7mh9jz6ufGiw\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 1128,
		"path": "../public/assets/shamsi-Bbu4yFwL.js"
	},
	"/assets/shell-BTTlVB9Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2af8-WeTDRzq9CUwB8cQLCZM6QrptqmE\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 11e3,
		"path": "../public/assets/shell-BTTlVB9Z.js"
	},
	"/assets/shop-DxqW4jsX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1371-yfI4elUxDuDBusH38wsYzM6W+Qs\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 4977,
		"path": "../public/assets/shop-DxqW4jsX.js"
	},
	"/assets/signup-CZViIwxH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e78-uYct3C5HpJUHMJawZc5kEkld2TQ\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 3704,
		"path": "../public/assets/signup-CZViIwxH.js"
	},
	"/assets/styles-Cd95kwTg.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"9724-k8hytpntXRHUBAVJtiEG1+vEbok\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 38692,
		"path": "../public/assets/styles-Cd95kwTg.css"
	},
	"/assets/types-DIwW6UMk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6016a-/4Oe+CFdCA/qnOkqql7HFmiYDzI\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 393578,
		"path": "../public/assets/types-DIwW6UMk.js"
	},
	"/assets/useNavigate-DYh_ZGuf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb-qH5PSS6N9sE2SAGnRY+8IHRctiY\"",
		"mtime": "2026-12-16T21:59:46.041Z",
		"size": 187,
		"path": "../public/assets/useNavigate-DYh_ZGuf.js"
	},
	"/brand/logo-en.png": {
		"type": "image/png",
		"etag": "\"7435-0Fa9qT21WVzekUU/x0TVTdHO8kA\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 29749,
		"path": "../public/brand/logo-en.png"
	},
	"/brand/logo-fa.png": {
		"type": "image/png",
		"etag": "\"58de-1FTV4iVT/w56fZj/T5lrmz5i0iU\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 22750,
		"path": "../public/brand/logo-fa.png"
	},
	"/fonts/lalezar-arabic-400.woff2": {
		"type": "font/woff2",
		"etag": "\"cba0-wRW7Quw0l54saiHJ7JNk3pH83VE\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 52128,
		"path": "../public/fonts/lalezar-arabic-400.woff2"
	},
	"/fonts/vazirmatn-arabic-400.woff2": {
		"type": "font/woff2",
		"etag": "\"5260-dwPyiBtwp8oSHsHihboxM/3GnpQ\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 21088,
		"path": "../public/fonts/vazirmatn-arabic-400.woff2"
	},
	"/fonts/vazirmatn-arabic-600.woff2": {
		"type": "font/woff2",
		"etag": "\"5520-E7ufLvap6zf548aNY9Y5sCakJTY\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 21792,
		"path": "../public/fonts/vazirmatn-arabic-600.woff2"
	},
	"/fonts/vazirmatn-arabic-700.woff2": {
		"type": "font/woff2",
		"etag": "\"54e0-Xdn3XJ0p83u/1ib4DhO4ofpbJtM\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 21728,
		"path": "../public/fonts/vazirmatn-arabic-700.woff2"
	},
	"/fonts/vazirmatn-latin-400.woff2": {
		"type": "font/woff2",
		"etag": "\"3ec4-diQosiyuwWgTcsPocEtwxA2TH4g\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 16068,
		"path": "../public/fonts/vazirmatn-latin-400.woff2"
	},
	"/shop/c-cans.jpg": {
		"type": "image/jpeg",
		"etag": "\"6c9c-dDi6UBthag7IuqngwYOSjBxMZ2c\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 27804,
		"path": "../public/shop/c-cans.jpg"
	},
	"/shop/c-cave.jpg": {
		"type": "image/jpeg",
		"etag": "\"979e-nAQUCb0+ZN/8UdX9D95wqM9Luhg\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 38814,
		"path": "../public/shop/c-cave.jpg"
	},
	"/shop/c-collar.jpg": {
		"type": "image/jpeg",
		"etag": "\"5361-Rtmy6sFJVMhjIsA+mMq+RbM/UbQ\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 21345,
		"path": "../public/shop/c-collar.jpg"
	},
	"/shop/c-feather.jpg": {
		"type": "image/jpeg",
		"etag": "\"7c84-zCC88Wt6Zw0GfAyBTFIjp79r6so\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 31876,
		"path": "../public/shop/c-feather.jpg"
	},
	"/shop/c-fountain.jpg": {
		"type": "image/jpeg",
		"etag": "\"6302-3DzAFTFKf6TkG5eBSd18WU7i6DY\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 25346,
		"path": "../public/shop/c-fountain.jpg"
	},
	"/shop/c-kibble.jpg": {
		"type": "image/jpeg",
		"etag": "\"7deb-7lQ0iLgfBgl2kRc6YwoVQNU91Nk\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 32235,
		"path": "../public/shop/c-kibble.jpg"
	},
	"/shop/c-litter.jpg": {
		"type": "image/jpeg",
		"etag": "\"50a5-YXFhkdJYDYf/IgI0J3pwm/4ZE4o\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 20645,
		"path": "../public/shop/c-litter.jpg"
	},
	"/shop/c-pouch.jpg": {
		"type": "image/jpeg",
		"etag": "\"6b61-Az4jiaX05hSvZ57Eo6+MvS0atHE\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 27489,
		"path": "../public/shop/c-pouch.jpg"
	},
	"/shop/c-scratch.jpg": {
		"type": "image/jpeg",
		"etag": "\"6163-7vwmXfIW9h3IdqTJhgA1cwq0lls\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 24931,
		"path": "../public/shop/c-scratch.jpg"
	},
	"/shop/c-shampoo.jpg": {
		"type": "image/jpeg",
		"etag": "\"51c2-0ASuuA1GxBF5PmlnxXWtOPiObeA\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 20930,
		"path": "../public/shop/c-shampoo.jpg"
	},
	"/shop/c-vita.jpg": {
		"type": "image/jpeg",
		"etag": "\"540b-J4JyQp1dKnDSOwbnwqmV+eksdJU\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 21515,
		"path": "../public/shop/c-vita.jpg"
	},
	"/shop/d-bed.jpg": {
		"type": "image/jpeg",
		"etag": "\"5031-LDSQB1pTdFMgBoCDca/plo1kWeo\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 20529,
		"path": "../public/shop/d-bed.jpg"
	},
	"/shop/d-bowls.jpg": {
		"type": "image/jpeg",
		"etag": "\"7f72-8DHqWbmxPB6utQWjIjYOr6UzwlU\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 32626,
		"path": "../public/shop/d-bowls.jpg"
	},
	"/shop/d-joint.jpg": {
		"type": "image/jpeg",
		"etag": "\"5b96-tmsBWDfTpYxRw+T5V1YnfBVqT8Y\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 23446,
		"path": "../public/shop/d-joint.jpg"
	},
	"/shop/d-kibble.jpg": {
		"type": "image/jpeg",
		"etag": "\"593c-Wa/nmfAHG8PJ0Ru6lJJ26nA84UI\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 22844,
		"path": "../public/shop/d-kibble.jpg"
	},
	"/shop/d-leash.jpg": {
		"type": "image/jpeg",
		"etag": "\"95ec-bDPpWgFOp4gSSy+pVgZvNMY/5cI\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 38380,
		"path": "../public/shop/d-leash.jpg"
	},
	"/shop/d-rope.jpg": {
		"type": "image/jpeg",
		"etag": "\"72bb-2hjLQ3CUkwtW1dkHV0nUFN0ll9c\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 29371,
		"path": "../public/shop/d-rope.jpg"
	},
	"/shop/d-shampoo.jpg": {
		"type": "image/jpeg",
		"etag": "\"5ebe-orL7062sVVAo8EaRNT4X7xw5Sh8\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 24254,
		"path": "../public/shop/d-shampoo.jpg"
	},
	"/shop/d-treat.jpg": {
		"type": "image/jpeg",
		"etag": "\"61da-2TLsEF4+noED2irw5FlFv59e5zM\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 25050,
		"path": "../public/shop/d-treat.jpg"
	},
	"/shop/hero-cat.webp": {
		"type": "image/webp",
		"etag": "\"218e-fMWpZfElhFWu7u1YJ4Uqadd4zVY\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 8590,
		"path": "../public/shop/hero-cat.webp"
	},
	"/shop/hero-dog.webp": {
		"type": "image/webp",
		"etag": "\"26cc-bzlgi+X/dZrL/zlTqfZpynJku94\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 9932,
		"path": "../public/shop/hero-dog.webp"
	},
	"/shop/hero-plate.jpg": {
		"type": "image/jpeg",
		"etag": "\"23f2-WD/ryLQmoivIOof1hfs0Y4diPK0\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 9202,
		"path": "../public/shop/hero-plate.jpg"
	},
	"/shop/hero.jpg": {
		"type": "image/jpeg",
		"etag": "\"7334-7BL8W/GR8JlJBO/XqbjCQ5DK+aE\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 29492,
		"path": "../public/shop/hero.jpg"
	},
	"/site/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"67c-yqBY6Md7UDGdPGphpN6aMhHSLtg\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 1660,
		"path": "../public/site/index.html"
	},
	"/site/shop.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"558-WmXvSSxkb1II8yROPTdHAYL8+7Q\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 1368,
		"path": "../public/site/shop.html"
	},
	"/site/site.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"a07-Hsqf1yKb0wyM1lMGXDJq+0mqCk4\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 2567,
		"path": "../public/site/site.css"
	},
	"/__grok/install/styles.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a3d-VUsWOMAheo1/P30EqU5qaIkyvIQ\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 6717,
		"path": "../public/__grok/install/styles.css"
	},
	"/media/josera/catelux.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b73e-/elEjUmEn9XYhPOArcx7wvRNNfk\"",
		"mtime": "2026-12-16T21:59:47.449Z",
		"size": 112446,
		"path": "../public/media/josera/catelux.jpg"
	},
	"/media/josera/culinesse.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b3f2-u6WC4vLZy0v78tYga6CB2o/bHEE\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 111602,
		"path": "../public/media/josera/culinesse.jpg"
	},
	"/media/josera/dailycat.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ab06-h/coaVGwIAGhpOuGqRPc4IsF/zk\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 109318,
		"path": "../public/media/josera/dailycat.jpg"
	},
	"/media/josera/indoor.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ecb4-2Xs5U5OKUdbnPC6jOpKimrIWqpI\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 126132,
		"path": "../public/media/josera/indoor.jpg"
	},
	"/media/josera/kitten-grainfree.jpg": {
		"type": "image/jpeg",
		"etag": "\"15614-DSNXAShPyxm4v+oeC0dZmnvFcUo\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 87572,
		"path": "../public/media/josera/kitten-grainfree.jpg"
	},
	"/media/josera/kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"12e88-Q5fAZnKsjTeRnJ5WnM+tiQwhyXw\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 77448,
		"path": "../public/media/josera/kitten.jpg"
	},
	"/media/josera/largecat.jpg": {
		"type": "image/jpeg",
		"etag": "\"186dc-FTyVicHizkECxOlCejaFLdSr7fA\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 100060,
		"path": "../public/media/josera/largecat.jpg"
	},
	"/media/josera/leger.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a671-ZW4srP1yNl9HbuiEgdHrlZkowaw\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 108145,
		"path": "../public/media/josera/leger.jpg"
	},
	"/media/josera/marinesse.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b25e-vKW7lRROyGoGfzEv3mmFlwSM0t0\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 111198,
		"path": "../public/media/josera/marinesse.jpg"
	},
	"/media/josera/naturecat.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a248-sRdojgUvxmekvaRV+CKNSkiJp6Q\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 107080,
		"path": "../public/media/josera/naturecat.jpg"
	},
	"/media/josera/senior-grainfree.jpg": {
		"type": "image/jpeg",
		"etag": "\"17153-bhzWr6H0jnCmrBaT6mTquRqZfvs\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 94547,
		"path": "../public/media/josera/senior-grainfree.jpg"
	},
	"/media/josera/senior.jpg": {
		"type": "image/jpeg",
		"etag": "\"20dda-LuxP4nqOzJENYGX9DR1M9/QbhXw\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 134618,
		"path": "../public/media/josera/senior.jpg"
	},
	"/media/josera/sensicat.jpg": {
		"type": "image/jpeg",
		"etag": "\"19a48-4Han1jjt4avx2Pi1T/Lq9drcxiA\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 105032,
		"path": "../public/media/josera/sensicat.jpg"
	},
	"/media/josera-extra/gastro-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"bf84-EtJ/ofl0A3gXSuv4L18th+B7mE8\"",
		"mtime": "2026-12-16T21:59:47.449Z",
		"size": 49028,
		"path": "../public/media/josera-extra/gastro-cat-dry.jpg"
	},
	"/media/josera-extra/hypoallergenic-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"100e0-rAFLEMNJk5e33lIPoG4L7n9bxzQ\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 65760,
		"path": "../public/media/josera-extra/hypoallergenic-cat-dry.jpg"
	},
	"/media/josera-extra/hypoallergenic-dog-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"d39c-6UdCEhxZGSqEQTyY3S53jLpkfFA\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 54172,
		"path": "../public/media/josera-extra/hypoallergenic-dog-dry.jpg"
	},
	"/media/josera-extra/josidog-active.jpg": {
		"type": "image/jpeg",
		"etag": "\"fcaf-kqBEPp+fNBbe9qi0B+esCC+5Uo8\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 64687,
		"path": "../public/media/josera-extra/josidog-active.jpg"
	},
	"/media/josera-extra/josidog-adult-sensitive.jpg": {
		"type": "image/jpeg",
		"etag": "\"106f9-AU88f/TjsTaWXrQGaE44cxsUZA4\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 67321,
		"path": "../public/media/josera-extra/josidog-adult-sensitive.jpg"
	},
	"/media/josera-extra/josidog-agilo-sport.jpg": {
		"type": "image/jpeg",
		"etag": "\"fc28-vMjrP6V7SVT6nqg8/V4B5aLx3xQ\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 64552,
		"path": "../public/media/josera-extra/josidog-agilo-sport.jpg"
	},
	"/media/josera-extra/josidog-economy.jpg": {
		"type": "image/jpeg",
		"etag": "\"e032-XoqsH3YVPGsd9Nl3FBzrRVjm0EY\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 57394,
		"path": "../public/media/josera-extra/josidog-economy.jpg"
	},
	"/media/josera-extra/josidog-family.jpg": {
		"type": "image/jpeg",
		"etag": "\"d8d6-8mcaFzikwRP8F2l/AM3U2/2pXtc\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 55510,
		"path": "../public/media/josera-extra/josidog-family.jpg"
	},
	"/media/josera-extra/josidog-junior-sensitive.jpg": {
		"type": "image/jpeg",
		"etag": "\"fae6-6qpabOnYmNd+Y6o+NdAsb+6g9o4\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 64230,
		"path": "../public/media/josera-extra/josidog-junior-sensitive.jpg"
	},
	"/media/josera-extra/josidog-junior.jpg": {
		"type": "image/jpeg",
		"etag": "\"d9cc-FYKPgcLbet3MqUnyBlHBaEfc2PE\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 55756,
		"path": "../public/media/josera-extra/josidog-junior.jpg"
	},
	"/media/josera-extra/josidog-lamb-basic.jpg": {
		"type": "image/jpeg",
		"etag": "\"f5ac-wG7845kJ6PvgBcggNnMZ0k6Hu00\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 62892,
		"path": "../public/media/josera-extra/josidog-lamb-basic.jpg"
	},
	"/media/josera-extra/josidog-master-mix.jpg": {
		"type": "image/jpeg",
		"etag": "\"e34b-xQXBNbKo4B6dRmP5dnEnMgKm1us\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 58187,
		"path": "../public/media/josera-extra/josidog-master-mix.jpg"
	},
	"/media/josera-extra/josidog-mini.jpg": {
		"type": "image/jpeg",
		"etag": "\"117ee-xESfGMDcIZAIz2/Y/AgGztHpLJQ\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 71662,
		"path": "../public/media/josera-extra/josidog-mini.jpg"
	},
	"/media/josera-extra/josidog-regular.jpg": {
		"type": "image/jpeg",
		"etag": "\"f9c2-lYHU7wANxf2kQbN0PIqocjfc9rI\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 63938,
		"path": "../public/media/josera-extra/josidog-regular.jpg"
	},
	"/media/josera-extra/josidog-senior-light.jpg": {
		"type": "image/jpeg",
		"etag": "\"f739-OqPI9mTKBo4HQdmqk4WNWFpyfR4\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 63289,
		"path": "../public/media/josera-extra/josidog-senior-light.jpg"
	},
	"/media/josera-extra/medimaxi-chicken-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"11def-54Rr3FCEIbpZKzntxu283JyYNlI\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 73199,
		"path": "../public/media/josera-extra/medimaxi-chicken-rice.jpg"
	},
	"/media/josera-extra/medimaxi-chicken-sweet-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"121f3-ooHrnBf3OLHM0xlqYuKIgGFWoUs\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 74227,
		"path": "../public/media/josera-extra/medimaxi-chicken-sweet-potato.jpg"
	},
	"/media/josera-extra/mini-chicken-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"1155a-njZhxyxHl6Km0MRduwpsSCI+hQo\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 71002,
		"path": "../public/media/josera-extra/mini-chicken-rice.jpg"
	},
	"/media/josera-extra/mini-junior-duck-salmon.jpg": {
		"type": "image/jpeg",
		"etag": "\"11072-ODDfAfnPdMyk0l0W4Hw47g2XFVU\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 69746,
		"path": "../public/media/josera-extra/mini-junior-duck-salmon.jpg"
	},
	"/media/josera-extra/mini-senior-salmon.jpg": {
		"type": "image/jpeg",
		"etag": "\"e8fc-IUfs3vqRvl/z6+L0kDoGl71U+Z4\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 59644,
		"path": "../public/media/josera-extra/mini-senior-salmon.jpg"
	},
	"/media/josera-extra/renal-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"f4b0-rX8rJ4KNIHHEkItgcR9FUYaTFDk\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 62640,
		"path": "../public/media/josera-extra/renal-cat-dry.jpg"
	},
	"/media/josera-extra/senior-salmon-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"12638-VrIjAyJkCmgj2DF87m3SlT4EFwk\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 75320,
		"path": "../public/media/josera-extra/senior-salmon-rice.jpg"
	},
	"/media/josera-extra/urinary-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"f218-EbY/SzqsRyp1h1yWEBqhLM6iNRg\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 61976,
		"path": "../public/media/josera-extra/urinary-cat-dry.jpg"
	},
	"/media/josera-extra/weight-diabetic-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"dc4a-c/pRKxMxvQv1OPzDTpGMH7rWnjs\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 56394,
		"path": "../public/media/josera-extra/weight-diabetic-cat-dry.jpg"
	},
	"/media/josera-dog/daily-duck.jpg": {
		"type": "image/jpeg",
		"etag": "\"134b2-Sd8nqUSzrBhHo4nOsouQWUmRu8w\"",
		"mtime": "2026-12-16T21:59:47.449Z",
		"size": 79026,
		"path": "../public/media/josera-dog/daily-duck.jpg"
	},
	"/media/josera-dog/daily-menu-chicken.jpg": {
		"type": "image/jpeg",
		"etag": "\"13595-QrDwXcgZpHVpJWx+rkCT1JiOYW4\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 79253,
		"path": "../public/media/josera-dog/daily-menu-chicken.jpg"
	},
	"/media/josera-dog/daily-menu-salmon.jpg": {
		"type": "image/jpeg",
		"etag": "\"138f1-zA0Q9gGlpdbCu/bjoG/zSvTM4TY\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 80113,
		"path": "../public/media/josera-dog/daily-menu-salmon.jpg"
	},
	"/media/josera-dog/gastrointestinal-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"117a1-Z5ibY18oBilf6+KNdr25Xmel+7g\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 71585,
		"path": "../public/media/josera-dog/gastrointestinal-hund.jpg"
	},
	"/media/josera-dog/heart-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"1127c-tEUMLyBDe4SiYMWfPdLWhbQXbRY\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 70268,
		"path": "../public/media/josera-dog/heart-hund.jpg"
	},
	"/media/josera-dog/help-liver-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"b8f4-Zh3lo+xlXyAj9oUzUrLCoLYpfiQ\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 47348,
		"path": "../public/media/josera-dog/help-liver-hund.jpg"
	},
	"/media/josera-dog/josera-active-nature.jpg": {
		"type": "image/jpeg",
		"etag": "\"13d9f-PK0trDQJw20yK6ncUE2CARr+Svg\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 81311,
		"path": "../public/media/josera-dog/josera-active-nature.jpg"
	},
	"/media/josera-dog/josera-balance.jpg": {
		"type": "image/jpeg",
		"etag": "\"1297f-Nkv4wAF+VpxRt9Yi1MGjGoHuvIw\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 76159,
		"path": "../public/media/josera-dog/josera-balance.jpg"
	},
	"/media/josera-dog/josera-ente-kartoffel.jpg": {
		"type": "image/jpeg",
		"etag": "\"138ee-5g+eEw1cQtu+w8dN7/u4986TZgM\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 80110,
		"path": "../public/media/josera-dog/josera-ente-kartoffel.jpg"
	},
	"/media/josera-dog/josera-festival.jpg": {
		"type": "image/jpeg",
		"etag": "\"11a2f-HESk5miXU9zNIR0UfZeaP+rquuI\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 72239,
		"path": "../public/media/josera-dog/josera-festival.jpg"
	},
	"/media/josera-dog/josera-fiestaplus.jpg": {
		"type": "image/jpeg",
		"etag": "\"1350a-0JsEjww3EgnuIkNnmb9uJdXB+pw\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 79114,
		"path": "../public/media/josera-dog/josera-fiestaplus.jpg"
	},
	"/media/josera-dog/josera-gefluegel-menue.jpg": {
		"type": "image/jpeg",
		"etag": "\"13ca4-bYu1fAYv9paWwNsJFO3OvYmY/Sk\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 81060,
		"path": "../public/media/josera-dog/josera-gefluegel-menue.jpg"
	},
	"/media/josera-dog/josera-herring.jpg": {
		"type": "image/jpeg",
		"etag": "\"15d57-xCKgL6k8iwmd8lOyxkeo1nTkQ90\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 89431,
		"path": "../public/media/josera-dog/josera-herring.jpg"
	},
	"/media/josera-dog/josera-high-protein-chicken.jpg": {
		"type": "image/jpeg",
		"etag": "\"15037-3RSueH5j0TgICq6UlG3GYZIGjx4\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 86071,
		"path": "../public/media/josera-dog/josera-high-protein-chicken.jpg"
	},
	"/media/josera-dog/josera-high-protein-sea-fish.jpg": {
		"type": "image/jpeg",
		"etag": "\"151f4-QTgwxmRRdfkbIMo4FTAA6M2ezSc\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 86516,
		"path": "../public/media/josera-dog/josera-high-protein-sea-fish.jpg"
	},
	"/media/josera-dog/josera-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"1224e-8dbDa2VtTnH3Fi70mHPjTa/Rj+Q\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 74318,
		"path": "../public/media/josera-dog/josera-hypoallergenic.jpg"
	},
	"/media/josera-dog/josera-junior-duck-potato-relaunch25.jpg": {
		"type": "image/jpeg",
		"etag": "\"13ec4-UmRYQU2d3gm34RM0sGoVR4C99gU\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 81604,
		"path": "../public/media/josera-dog/josera-junior-duck-potato-relaunch25.jpg"
	},
	"/media/josera-dog/josera-junior-high-protein-sea-fish.jpg": {
		"type": "image/jpeg",
		"etag": "\"13d56-8GxZTsUSHGsxZsblkYmv5/9CV70\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 81238,
		"path": "../public/media/josera-dog/josera-junior-high-protein-sea-fish.jpg"
	},
	"/media/josera-dog/josera-kids.jpg": {
		"type": "image/jpeg",
		"etag": "\"12e11-8S6/KTWGy9PKGOf5k83qA6JqFvg\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 77329,
		"path": "../public/media/josera-dog/josera-kids.jpg"
	},
	"/media/josera-dog/josera-lachs-kartoffel.jpg": {
		"type": "image/jpeg",
		"etag": "\"13187-Gom6/hDOpXD3nuAMV/30e2p7sRI\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 78215,
		"path": "../public/media/josera-dog/josera-lachs-kartoffel.jpg"
	},
	"/media/josera-dog/josera-lamm-batate.jpg": {
		"type": "image/jpeg",
		"etag": "\"10df7-3H0mrQtzSCu/AgqrztfupLxQEpM\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 69111,
		"path": "../public/media/josera-dog/josera-lamm-batate.jpg"
	},
	"/media/josera-dog/josera-lamm-reis.jpg": {
		"type": "image/jpeg",
		"etag": "\"11f68-s82X9UYNt4TZL2qT8lbBFAFHdRk\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 73576,
		"path": "../public/media/josera-dog/josera-lamm-reis.jpg"
	},
	"/media/josera-dog/josera-large-breed.jpg": {
		"type": "image/jpeg",
		"etag": "\"13a93-8lAzP5uS7yW14oWc162pFxa+A2k\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 80531,
		"path": "../public/media/josera-dog/josera-large-breed.jpg"
	},
	"/media/josera-dog/josera-light-vital.jpg": {
		"type": "image/jpeg",
		"etag": "\"11e39-EUg2159s2xxbN+cvZ9rDcqkU2Ic\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 73273,
		"path": "../public/media/josera-dog/josera-light-vital.jpg"
	},
	"/media/josera-dog/josera-medi-maxi-duck-sweet-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"169d9-OPR2uYJrrHqbfpNyREYLCl4iGI4\"",
		"mtime": "2026-12-16T21:59:47.457Z",
		"size": 92633,
		"path": "../public/media/josera-dog/josera-medi-maxi-duck-sweet-potato.jpg"
	},
	"/media/josera-dog/josera-medi-maxi-senior-duck-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"1803f-AeZuGYoBErVO0SYFwqKSA66LRjY\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 98367,
		"path": "../public/media/josera-dog/josera-medi-maxi-senior-duck-potato.jpg"
	},
	"/media/josera-dog/josera-mini-herring.jpg": {
		"type": "image/jpeg",
		"etag": "\"1535b-xdr9ZDb4xEXObxm/9ZDFG3buoyU\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 86875,
		"path": "../public/media/josera-dog/josera-mini-herring.jpg"
	},
	"/media/josera-dog/josera-mini-lamb-sweet-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"138cb-F/F5WV69lsTU7GfxYtELja+nGSY\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 80075,
		"path": "../public/media/josera-dog/josera-mini-lamb-sweet-potato.jpg"
	},
	"/media/josera-dog/josera-mini-senior-chicken-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"12042-1mcVU8uYj6UCoSpA6YrSG1M7dXo\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 73794,
		"path": "../public/media/josera-dog/josera-mini-senior-chicken-rice.jpg"
	},
	"/media/josera-dog/josera-mini-senior.jpg": {
		"type": "image/jpeg",
		"etag": "\"1156b-odafrDycKsi4Jeev6oFxl0pKmgk\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 71019,
		"path": "../public/media/josera-dog/josera-mini-senior.jpg"
	},
	"/media/josera-dog/josera-minideluxe.jpg": {
		"type": "image/jpeg",
		"etag": "\"12736-mAb9ijBHPZkzPws/sz+L8zVURIA\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 75574,
		"path": "../public/media/josera-dog/josera-minideluxe.jpg"
	},
	"/media/josera-dog/josera-minijunior.jpg": {
		"type": "image/jpeg",
		"etag": "\"12a35-NYFjfkjTlH/msJ7ejQwdufX7oo8\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 76341,
		"path": "../public/media/josera-dog/josera-minijunior.jpg"
	},
	"/media/josera-dog/josera-miniwell.jpg": {
		"type": "image/jpeg",
		"etag": "\"12854-aT8uCs3/zXuu53ShG5qs9PPv4Bk\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 75860,
		"path": "../public/media/josera-dog/josera-miniwell.jpg"
	},
	"/media/josera-dog/josera-mother-puppy-salmon-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"14456-Ew7uEI0/rokNAFQa1GVcqb249XA\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 83030,
		"path": "../public/media/josera-dog/josera-mother-puppy-salmon-rice.jpg"
	},
	"/media/josera-dog/josera-nature-energetic.jpg": {
		"type": "image/jpeg",
		"etag": "\"13eb0-5VRg/yzHIOc2hiVS5pr4+uzhkjk\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 81584,
		"path": "../public/media/josera-dog/josera-nature-energetic.jpg"
	},
	"/media/josera-dog/josera-optiness.jpg": {
		"type": "image/jpeg",
		"etag": "\"12c9c-WgU16523HcV7acqa0dHPVa1mYtY\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 76956,
		"path": "../public/media/josera-dog/josera-optiness.jpg"
	},
	"/media/josera-dog/josera-seniorplus.jpg": {
		"type": "image/jpeg",
		"etag": "\"13de2-Pyb5J2jQGabD2+vG0jUI364YxtY\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 81378,
		"path": "../public/media/josera-dog/josera-seniorplus.jpg"
	},
	"/media/josera-dog/josera-sensiadult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11c8e-XBaPcAcBJ03ggpjQumazU54BdI8\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 72846,
		"path": "../public/media/josera-dog/josera-sensiadult.jpg"
	},
	"/media/josera-dog/josera-sensijunior.jpg": {
		"type": "image/jpeg",
		"etag": "\"14749-x9cuGZG1ZcRpMCVOTSB8ozzuF3c\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 83785,
		"path": "../public/media/josera-dog/josera-sensijunior.jpg"
	},
	"/media/josera-dog/josera-sensiplus.jpg": {
		"type": "image/jpeg",
		"etag": "\"12dd2-7dLZn4+7mf6ShjhtmDAZ/i/C4jU\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 77266,
		"path": "../public/media/josera-dog/josera-sensiplus.jpg"
	},
	"/media/josera-dog/josera-vegetarian.jpg": {
		"type": "image/jpeg",
		"etag": "\"16689-OTSRS6IbeDTNSj+SCS8xgf58VcA\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 91785,
		"path": "../public/media/josera-dog/josera-vegetarian.jpg"
	},
	"/media/josera-dog/josera-youngstar.jpg": {
		"type": "image/jpeg",
		"etag": "\"1356e-9Wv643gYQVrcYyfDhWxu8r70i00\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 79214,
		"path": "../public/media/josera-dog/josera-youngstar.jpg"
	},
	"/media/josera-dog/mini-duck-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"13e5b-QTNsPieUhL1QVHJfPAvuRSme/y8\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 81499,
		"path": "../public/media/josera-dog/mini-duck-potato.jpg"
	},
	"/media/josera-dog/mini-salmon-chicken.jpg": {
		"type": "image/jpeg",
		"etag": "\"13245-YWUjl/7P8peqWLVrRJX5XTdUQ5U\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 78405,
		"path": "../public/media/josera-dog/mini-salmon-chicken.jpg"
	},
	"/media/josera-dog/renal-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"11202-Ef/tiO5RRkL0dc0FtU27y5MrLQk\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 70146,
		"path": "../public/media/josera-dog/renal-hund.jpg"
	},
	"/media/josera-dog/weight-diabetic-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"1104b-Ss62X4vjleNVnP54TcjXyp7oTdI\"",
		"mtime": "2026-12-16T21:59:47.461Z",
		"size": 69707,
		"path": "../public/media/josera-dog/weight-diabetic-hund.jpg"
	},
	"/media/litter/catmat-lavender.jpg": {
		"type": "image/jpeg",
		"etag": "\"ba09-rR+Eg+Sgc7O18DToMEQBe+fg644\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 47625,
		"path": "../public/media/litter/catmat-lavender.jpg"
	},
	"/media/litter/catmat-ocean.jpg": {
		"type": "image/jpeg",
		"etag": "\"ba09-rR+Eg+Sgc7O18DToMEQBe+fg644\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 47625,
		"path": "../public/media/litter/catmat-ocean.jpg"
	},
	"/media/litter/catmat-plain.jpg": {
		"type": "image/jpeg",
		"etag": "\"ca3e-Ne1bevj7RoxzohThl8TBnoGLZbY\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 51774,
		"path": "../public/media/litter/catmat-plain.jpg"
	},
	"/media/litter/meocat-carbon.jpg": {
		"type": "image/jpeg",
		"etag": "\"10594-1NGoBKSAJJ7JvaVq14v6deRr5qE\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 66964,
		"path": "../public/media/litter/meocat-carbon.jpg"
	},
	"/media/litter/meocat-eco-carbon.jpg": {
		"type": "image/jpeg",
		"etag": "\"d548-G3v6/KGujf929q8fFb4a9QxbPGg\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 54600,
		"path": "../public/media/litter/meocat-eco-carbon.jpg"
	},
	"/media/litter/meocat-eco.jpg": {
		"type": "image/jpeg",
		"etag": "\"d548-G3v6/KGujf929q8fFb4a9QxbPGg\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 54600,
		"path": "../public/media/litter/meocat-eco.jpg"
	},
	"/media/litter/meocat-plain.jpg": {
		"type": "image/jpeg",
		"etag": "\"efd2-NlUySUDH8b4pdHNx/jh8f7uKFXY\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 61394,
		"path": "../public/media/litter/meocat-plain.jpg"
	},
	"/media/litter/meocat-scented.jpg": {
		"type": "image/jpeg",
		"etag": "\"efd2-NlUySUDH8b4pdHNx/jh8f7uKFXY\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 61394,
		"path": "../public/media/litter/meocat-scented.jpg"
	},
	"/media/litter/petopia-carbon.jpg": {
		"type": "image/jpeg",
		"etag": "\"2ae4-mAeAw3KRtK5YTgRuAMJ5vedNWS0\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 10980,
		"path": "../public/media/litter/petopia-carbon.jpg"
	},
	"/media/litter/petopia-extra.jpg": {
		"type": "image/jpeg",
		"etag": "\"9edb-/85CSB51UN0pWAQeC3DoXREs6Bc\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 40667,
		"path": "../public/media/litter/petopia-extra.jpg"
	},
	"/media/litter/petopia-plain.jpg": {
		"type": "image/jpeg",
		"etag": "\"10b79-uxN7B9c9Ng9s/6/Zcgm0bpNlNV0\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 68473,
		"path": "../public/media/litter/petopia-plain.jpg"
	},
	"/media/litter/petopia-ultra.jpg": {
		"type": "image/jpeg",
		"etag": "\"10b79-uxN7B9c9Ng9s/6/Zcgm0bpNlNV0\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 68473,
		"path": "../public/media/litter/petopia-ultra.jpg"
	},
	"/media/nulo/cat-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"87f4-PEJwwY6eUy/isViXgUPyXho4Zh4\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 34804,
		"path": "../public/media/nulo/cat-adult.jpg"
	},
	"/media/nulo/cat-multi.jpg": {
		"type": "image/jpeg",
		"etag": "\"8937-z0XHUY1R1ZIpOnEu2Rk4ltAnSQQ\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 35127,
		"path": "../public/media/nulo/cat-multi.jpg"
	},
	"/media/nulo/cat-sterilized.jpg": {
		"type": "image/jpeg",
		"etag": "\"8d2e-4Y7l29bEhzWu7VjAO1vt32tuSRg\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 36142,
		"path": "../public/media/nulo/cat-sterilized.jpg"
	},
	"/media/nulo/dog-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"801b-owaY4rj1+pP38XM8+35g3Y53zvg\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 32795,
		"path": "../public/media/nulo/dog-adult.jpg"
	},
	"/media/nulo/dog-guard.jpg": {
		"type": "image/jpeg",
		"etag": "\"8d90-NThFo6Xo48ZfMVPkqCdlUON/pW0\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 36240,
		"path": "../public/media/nulo/dog-guard.jpg"
	},
	"/media/nulo/dog-sterilized.jpg": {
		"type": "image/jpeg",
		"etag": "\"8453-sjOKSwwDnPINux5rgSKQHrfLNJc\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 33875,
		"path": "../public/media/nulo/dog-sterilized.jpg"
	},
	"/media/nulo/kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"8ada-1WgFtRA8I2CSpL+hDvbpGmn6jk8\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 35546,
		"path": "../public/media/nulo/kitten.jpg"
	},
	"/media/nulo/puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"8dd4-zE5xs2Lo/8EXphbLGBiELw/HZ8s\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 36308,
		"path": "../public/media/nulo/puppy.jpg"
	},
	"/media/wet/gourmet.jpg": {
		"type": "image/jpeg",
		"etag": "\"6c9c-dDi6UBthag7IuqngwYOSjBxMZ2c\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 27804,
		"path": "../public/media/wet/gourmet.jpg"
	},
	"/media/wet/pablo.jpg": {
		"type": "image/jpeg",
		"etag": "\"6c9c-dDi6UBthag7IuqngwYOSjBxMZ2c\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 27804,
		"path": "../public/media/wet/pablo.jpg"
	},
	"/media/wet/persa.jpg": {
		"type": "image/jpeg",
		"etag": "\"61da-2TLsEF4+noED2irw5FlFv59e5zM\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 25050,
		"path": "../public/media/wet/persa.jpg"
	},
	"/media/wet/reflex.jpg": {
		"type": "image/jpeg",
		"etag": "\"6b61-Az4jiaX05hSvZ57Eo6+MvS0atHE\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 27489,
		"path": "../public/media/wet/reflex.jpg"
	},
	"/media/wet/shayer-natural.jpg": {
		"type": "image/jpeg",
		"etag": "\"d92d-LkDHycstT1tBS9erGYppqweibqo\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 55597,
		"path": "../public/media/wet/shayer-natural.jpg"
	},
	"/media/wet/shayer-pate-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"720a-sjEcCrKnaBnzOFhYE7LNAUpedcs\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 29194,
		"path": "../public/media/wet/shayer-pate-dog.jpg"
	},
	"/media/wet/wanpy-cream.jpg": {
		"type": "image/jpeg",
		"etag": "\"61da-2TLsEF4+noED2irw5FlFv59e5zM\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 25050,
		"path": "../public/media/wet/wanpy-cream.jpg"
	},
	"/media/wet/wanpy-pudding.jpg": {
		"type": "image/jpeg",
		"etag": "\"61da-2TLsEF4+noED2irw5FlFv59e5zM\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 25050,
		"path": "../public/media/wet/wanpy-pudding.jpg"
	},
	"/media/wet/whiskas.jpg": {
		"type": "image/jpeg",
		"etag": "\"6b61-Az4jiaX05hSvZ57Eo6+MvS0atHE\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 27489,
		"path": "../public/media/wet/whiskas.jpg"
	},
	"/media/wet/winston.jpg": {
		"type": "image/jpeg",
		"etag": "\"a1d1-qGY9UNnmGoI2BI0J30WCePluaSY\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 41425,
		"path": "../public/media/wet/winston.jpg"
	},
	"/site/brand/logo-en.png": {
		"type": "image/png",
		"etag": "\"7435-0Fa9qT21WVzekUU/x0TVTdHO8kA\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 29749,
		"path": "../public/site/brand/logo-en.png"
	},
	"/media/royal/cat-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"bc4d-JMz+tobWNAXXV2BRYyPWloN/ANQ\"",
		"mtime": "2026-12-16T21:59:47.453Z",
		"size": 48205,
		"path": "../public/media/royal/cat-adult.jpg"
	},
	"/media/royal/cat-ageing-11-2b-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"ec84-nBLADoKHadsvUeAgAWaldTBNleA\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 60548,
		"path": "../public/media/royal/cat-ageing-11-2b-sterilised.jpg"
	},
	"/media/royal/cat-ageing-11-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"e861-VvYxDABudyzG5olxuK148fnAo2Y\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 59489,
		"path": "../public/media/royal/cat-ageing-11-2b.jpg"
	},
	"/media/royal/cat-ageing-15-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"ee90-FmNas4who+d+hSX8QeiaBa3T0so\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 61072,
		"path": "../public/media/royal/cat-ageing-15-2b.jpg"
	},
	"/media/royal/cat-anallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"c7b8-VysHpic82cym0iOGqiwzx3vgjEg\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 51128,
		"path": "../public/media/royal/cat-anallergenic.jpg"
	},
	"/media/royal/cat-appetite-control-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"11ab9-M8GYTTU8mOoP3YGUvIuBJF56TQI\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 72377,
		"path": "../public/media/royal/cat-appetite-control-care.jpg"
	},
	"/media/royal/cat-bengal-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"fc89-8YffDufkPulpjVfJXX1fGgi6QFo\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 64649,
		"path": "../public/media/royal/cat-bengal-adult.jpg"
	},
	"/media/royal/cat-british-shorthair-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"f3a1-O6Lc2ozv54nOTqIilunuwsAAywo\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 62369,
		"path": "../public/media/royal/cat-british-shorthair-adult.jpg"
	},
	"/media/royal/cat-british-shorthair-kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"edbc-XBJo8d64CT/HJqk8XMwdt1ioNnc\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 60860,
		"path": "../public/media/royal/cat-british-shorthair-kitten.jpg"
	},
	"/media/royal/cat-calm.jpg": {
		"type": "image/jpeg",
		"etag": "\"bb04-qk24/yepIjqwDhfk68YzsX5npdI\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 47876,
		"path": "../public/media/royal/cat-calm.jpg"
	},
	"/media/royal/cat-cardiac.jpg": {
		"type": "image/jpeg",
		"etag": "\"c4ac-cjcB2zUwT7hf4Zrrl/ZXOI2PXjg\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 50348,
		"path": "../public/media/royal/cat-cardiac.jpg"
	},
	"/media/royal/cat-cat-skin-26-coat-1323.jpg": {
		"type": "image/jpeg",
		"etag": "\"c529-2Pg711ZttaB1h8nuNHeEqAcNzgc\"",
		"mtime": "2026-12-16T21:59:47.465Z",
		"size": 50473,
		"path": "../public/media/royal/cat-cat-skin-26-coat-1323.jpg"
	},
	"/media/royal/cat-dental-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"106f8-4s54X07WZUpNycpyW6zJz18Mums\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 67320,
		"path": "../public/media/royal/cat-dental-care.jpg"
	},
	"/media/royal/cat-dental.jpg": {
		"type": "image/jpeg",
		"etag": "\"c88f-NnAAl9WmPQRAKpI+GaQ+LKaLxzk\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 51343,
		"path": "../public/media/royal/cat-dental.jpg"
	},
	"/media/royal/cat-diabetic.jpg": {
		"type": "image/jpeg",
		"etag": "\"cbe9-Lnw5k9LQmFB8jEGoxMUHS+BArnk\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 52201,
		"path": "../public/media/royal/cat-diabetic.jpg"
	},
	"/media/royal/cat-digestive-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"10ed0-SYbkKY7k8KUO+ra60Ii39La/aVE\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 69328,
		"path": "../public/media/royal/cat-digestive-care.jpg"
	},
	"/media/royal/cat-early-renal.jpg": {
		"type": "image/jpeg",
		"etag": "\"c72b-D8FhCzl4UXyIb177jLx47jTazr8\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 50987,
		"path": "../public/media/royal/cat-early-renal.jpg"
	},
	"/media/royal/cat-fit-32.jpg": {
		"type": "image/jpeg",
		"etag": "\"ed67-NNxJ/x6CHTyDMK3A9Qmq5xhS04E\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 60775,
		"path": "../public/media/royal/cat-fit-32.jpg"
	},
	"/media/royal/cat-fussy.jpg": {
		"type": "image/jpeg",
		"etag": "\"e30f-w2dLwrmvpFSoyfomYZNzZEV/QPk\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 58127,
		"path": "../public/media/royal/cat-fussy.jpg"
	},
	"/media/royal/cat-gastrointestinal-fibre-response.jpg": {
		"type": "image/jpeg",
		"etag": "\"c982-Ul15Lb8GRAsVtwbMJdGuyUkhZOU\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 51586,
		"path": "../public/media/royal/cat-gastrointestinal-fibre-response.jpg"
	},
	"/media/royal/cat-hair-26skin-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1015a-OVfM0dVhbUbRUWt7cNy5LXJoxqU\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 65882,
		"path": "../public/media/royal/cat-hair-26skin-care.jpg"
	},
	"/media/royal/cat-hairball-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"10fb9-l8hDTtBVggJ14LU16VnRhXjF2ms\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 69561,
		"path": "../public/media/royal/cat-hairball-care.jpg"
	},
	"/media/royal/cat-hepatic.jpg": {
		"type": "image/jpeg",
		"etag": "\"c3dc-5v3p6e0IF3G/NWCejdzp2fNMgtA\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 50140,
		"path": "../public/media/royal/cat-hepatic.jpg"
	},
	"/media/royal/cat-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"caf1-hyuAmNNnJE5P1OgMb/GdXyR2eNc\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 51953,
		"path": "../public/media/royal/cat-hypoallergenic.jpg"
	},
	"/media/royal/cat-indoor-27.jpg": {
		"type": "image/jpeg",
		"etag": "\"f6f6-G57hOzTbIHeCyLyhIy7hgqKkZnY\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 63222,
		"path": "../public/media/royal/cat-indoor-27.jpg"
	},
	"/media/royal/cat-indoor-7-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"f47c-8D6wxi23NBWMdWxTjhJU7iyvdRc\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 62588,
		"path": "../public/media/royal/cat-indoor-7-2b.jpg"
	},
	"/media/royal/cat-indoor-appetite-control.jpg": {
		"type": "image/jpeg",
		"etag": "\"fa18-nOMUaJkxpLMiUmX6i7pg3ZydQKs\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 64024,
		"path": "../public/media/royal/cat-indoor-appetite-control.jpg"
	},
	"/media/royal/cat-indoor-long-hair.jpg": {
		"type": "image/jpeg",
		"etag": "\"ec88-ueBEcrXa7QvMiWpZQSuoKrL6xhg\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 60552,
		"path": "../public/media/royal/cat-indoor-long-hair.jpg"
	},
	"/media/royal/cat-kitten-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"f1f7-rkgMTjpFCs3Wsaz/FnhXjYdo6nA\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 61943,
		"path": "../public/media/royal/cat-kitten-sterilised.jpg"
	},
	"/media/royal/cat-kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"e73a-p2hUG4ck4VjCw/AUHXNQNElM0u8\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 59194,
		"path": "../public/media/royal/cat-kitten.jpg"
	},
	"/media/royal/cat-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"f012-obCj5NTF+7RDWOKQq/4y/BsvAhU\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 61458,
		"path": "../public/media/royal/cat-light-weight-care.jpg"
	},
	"/media/royal/cat-maine-coon-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"fdb0-y3MDbJ2c4ABWLxoSsdYzQWUjUII\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 64944,
		"path": "../public/media/royal/cat-maine-coon-adult.jpg"
	},
	"/media/royal/cat-maine-coon-kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"ef3d-BpBjqmvRppP6I/g/6BLTadJKALI\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 61245,
		"path": "../public/media/royal/cat-maine-coon-kitten.jpg"
	},
	"/media/royal/cat-mature-consult-balance.jpg": {
		"type": "image/jpeg",
		"etag": "\"c8ee-HS05/02ORqNwy7bddXuMvYH3yvQ\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 51438,
		"path": "../public/media/royal/cat-mature-consult-balance.jpg"
	},
	"/media/royal/cat-mature-consult.jpg": {
		"type": "image/jpeg",
		"etag": "\"c4f6-QZgoDERyg56WgXRuTcx/0hzq9PU\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 50422,
		"path": "../public/media/royal/cat-mature-consult.jpg"
	},
	"/media/royal/cat-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"c5a8-1s0KTuLk4tdMXCSKAv9shL8Jr6Y\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 50600,
		"path": "../public/media/royal/cat-mobility.jpg"
	},
	"/media/royal/cat-mother-26-babycat.jpg": {
		"type": "image/jpeg",
		"etag": "\"ea0f-luaxL2sFiDaVvUH6uE8nQQxOsgk\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 59919,
		"path": "../public/media/royal/cat-mother-26-babycat.jpg"
	},
	"/media/royal/cat-multifunction-therapeutic-diet-so-afr-feline.jpg": {
		"type": "image/jpeg",
		"etag": "\"a57c-75km6MVC8jAYVPbGG3sguklsPTQ\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 42364,
		"path": "../public/media/royal/cat-multifunction-therapeutic-diet-so-afr-feline.jpg"
	},
	"/media/royal/cat-neutered-satiety-balance.jpg": {
		"type": "image/jpeg",
		"etag": "\"c849-FUHqSXUfCXE8I1kuM4xC9pHAl34\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 51273,
		"path": "../public/media/royal/cat-neutered-satiety-balance.jpg"
	},
	"/media/royal/cat-norwegian-forest-cat-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"f755-GmmDzU8P2dZ7SPbh8snXbcwLC7M\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 63317,
		"path": "../public/media/royal/cat-norwegian-forest-cat-adult.jpg"
	},
	"/media/royal/cat-outdoor-7-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"f616-yw0CS/paRO3Dlg95SFTwQypKn5Y\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 62998,
		"path": "../public/media/royal/cat-outdoor-7-2b.jpg"
	},
	"/media/royal/cat-outdoor.jpg": {
		"type": "image/jpeg",
		"etag": "\"e9a9-pGIzMQHK8WSg5Lq98UzA3WAM/EM\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 59817,
		"path": "../public/media/royal/cat-outdoor.jpg"
	},
	"/media/royal/cat-persian-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"f1b8-l6MnQEnWnR7FXX7QdlmBNJlQw+4\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 61880,
		"path": "../public/media/royal/cat-persian-adult.jpg"
	},
	"/media/royal/cat-persian-kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"ee1a-d5e1FyGigly9bg5YdzdM51+b5PQ\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 60954,
		"path": "../public/media/royal/cat-persian-kitten.jpg"
	},
	"/media/royal/cat-ragdoll-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"ecaf-D8ts9UZTwqKhWWtwg6MOyaIJImg\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 60591,
		"path": "../public/media/royal/cat-ragdoll-adult.jpg"
	},
	"/media/royal/cat-renal-2b-hyppoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"d16e-mR4QFCtPYmHHHb7xGXsdaVYQK9E\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 53614,
		"path": "../public/media/royal/cat-renal-2b-hyppoallergenic.jpg"
	},
	"/media/royal/cat-renal-2b-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"c782-oJegAAlu7uyI0hrz10lAsCxfFwc\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 51074,
		"path": "../public/media/royal/cat-renal-2b-mobility.jpg"
	},
	"/media/royal/cat-renal-select.jpg": {
		"type": "image/jpeg",
		"etag": "\"c6bd-igY6RSaWBWtnir4cUedLwHgGmqk\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 50877,
		"path": "../public/media/royal/cat-renal-select.jpg"
	},
	"/media/royal/cat-renal-special.jpg": {
		"type": "image/jpeg",
		"etag": "\"c7a3-uLI62lMlAdMjQhl961Ff4si4auE\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 51107,
		"path": "../public/media/royal/cat-renal-special.jpg"
	},
	"/media/royal/cat-renal.jpg": {
		"type": "image/jpeg",
		"etag": "\"bff1-PJ9fNY/j6J6ObXuMlyfr0W8RaFA\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 49137,
		"path": "../public/media/royal/cat-renal.jpg"
	},
	"/media/royal/cat-satiety-2b-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"c67d-0rhiAdr3MylUeLvWLRPewt5WVbU\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 50813,
		"path": "../public/media/royal/cat-satiety-2b-mobility.jpg"
	},
	"/media/royal/cat-satiety-weight-management.jpg": {
		"type": "image/jpeg",
		"etag": "\"ca22-BA6pMhqbHFjhNoaNCkDn1epCOGI\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 51746,
		"path": "../public/media/royal/cat-satiety-weight-management.jpg"
	},
	"/media/royal/cat-sensible-33.jpg": {
		"type": "image/jpeg",
		"etag": "\"ef82-ARFvDdzDpYkuDm+NHNqqRgSUMqM\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 61314,
		"path": "../public/media/royal/cat-sensible-33.jpg"
	},
	"/media/royal/cat-sensitivity-control.jpg": {
		"type": "image/jpeg",
		"etag": "\"c9bb-dnoJvYM8HPob1WLL8TvbsVQBLeM\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 51643,
		"path": "../public/media/royal/cat-sensitivity-control.jpg"
	},
	"/media/royal/cat-siamese-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"f36d-BSxEAodCk8OyFGYw/e9qnzaM0ug\"",
		"mtime": "2026-12-16T21:59:47.469Z",
		"size": 62317,
		"path": "../public/media/royal/cat-siamese-adult.jpg"
	},
	"/media/royal/cat-skin-26-coat.jpg": {
		"type": "image/jpeg",
		"etag": "\"c529-2Pg711ZttaB1h8nuNHeEqAcNzgc\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 50473,
		"path": "../public/media/royal/cat-skin-26-coat.jpg"
	},
	"/media/royal/cat-sphynx-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"ea1b-c7pus7Rf7aOelgrTcKJwGGhwHxY\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 59931,
		"path": "../public/media/royal/cat-sphynx-adult.jpg"
	},
	"/media/royal/cat-sterilised-37.jpg": {
		"type": "image/jpeg",
		"etag": "\"e45f-sKvyz29lWLzRY2FJ/cQPXg28uBE\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 58463,
		"path": "../public/media/royal/cat-sterilised-37.jpg"
	},
	"/media/royal/cat-urinary-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"10136-wRe00sbU79/76MuTsxTSj44eHX0\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 65846,
		"path": "../public/media/royal/cat-urinary-care.jpg"
	},
	"/media/royal/cat-urinary-so-2b-bladder-comfort-2b-satiety.jpg": {
		"type": "image/jpeg",
		"etag": "\"d534-AC0hHsWH0dhnYhlrkA528Or76G8\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 54580,
		"path": "../public/media/royal/cat-urinary-so-2b-bladder-comfort-2b-satiety.jpg"
	},
	"/media/royal/cat-urinary-so-2b-bladder-comfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"d59b-5M9Z8twvzHtso6FwbVVrCeKlIu4\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 54683,
		"path": "../public/media/royal/cat-urinary-so-2b-bladder-comfort.jpg"
	},
	"/media/royal/cat-urinary-so-2b-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"a57c-75km6MVC8jAYVPbGG3sguklsPTQ\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 42364,
		"path": "../public/media/royal/cat-urinary-so-2b-hypoallergenic.jpg"
	},
	"/media/royal/cat-urinary-so-ageing-7-2b-2b-bladder-comfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"d785-4MShGMtfkUdofoBSso8h82TKbzo\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 55173,
		"path": "../public/media/royal/cat-urinary-so-ageing-7-2b-2b-bladder-comfort.jpg"
	},
	"/media/royal/cat-urinary-so-moderate-calorie.jpg": {
		"type": "image/jpeg",
		"etag": "\"d86c-5DTT7p3h1jFP/Q0LUX3vmzsnCnE\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 55404,
		"path": "../public/media/royal/cat-urinary-so-moderate-calorie.jpg"
	},
	"/media/royal/cat-urinary-so.jpg": {
		"type": "image/jpeg",
		"etag": "\"ce8c-gecHg0xDOh4sN916aonF7qjQJcs\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 52876,
		"path": "../public/media/royal/cat-urinary-so.jpg"
	},
	"/media/royal/dog-adult-large-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"c424-M0k7ParHJQmxcP9ig8Wy35GNWNg\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 50212,
		"path": "../public/media/royal/dog-adult-large-dog.jpg"
	},
	"/media/royal/dog-adult-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"b716-mVhvpROaeFaYrLyslf5s33ylXTs\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 46870,
		"path": "../public/media/royal/dog-adult-small-dog.jpg"
	},
	"/media/royal/dog-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"c0fb-BippK1lw2NJb5zPDHTKPJDafi50\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 49403,
		"path": "../public/media/royal/dog-adult.jpg"
	},
	"/media/royal/dog-anallergenic-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"c400-IAN41Wg0ckxCJwHMDTrSOB1QSF0\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 50176,
		"path": "../public/media/royal/dog-anallergenic-small-dog.jpg"
	},
	"/media/royal/dog-anallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"c883-/UhO/uDJQnLe1mbjpgvwUshLdQY\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 51331,
		"path": "../public/media/royal/dog-anallergenic.jpg"
	},
	"/media/royal/dog-beagle-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1103d-2RDRCNgB0i3fTqdSGf9gUfqWEIo\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 69693,
		"path": "../public/media/royal/dog-beagle-adult.jpg"
	},
	"/media/royal/dog-bichon-frise-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"112bc-BS6UqceBDY7XfDsUfQ8D6zZIu8M\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 70332,
		"path": "../public/media/royal/dog-bichon-frise-adult.jpg"
	},
	"/media/royal/dog-boxer-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11575-Esk8ipyzJ1IY+6Fc9xEeH1h68gk\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 71029,
		"path": "../public/media/royal/dog-boxer-adult.jpg"
	},
	"/media/royal/dog-boxer-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"110f4-jnt0bmIKw+obQ9Rd5mULQw8HQoc\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 69876,
		"path": "../public/media/royal/dog-boxer-puppy.jpg"
	},
	"/media/royal/dog-bulldog-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11047-VjuGhMnovWYU+tO13Hi5XVBi2i4\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 69703,
		"path": "../public/media/royal/dog-bulldog-adult.jpg"
	},
	"/media/royal/dog-bulldog-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"11319-qlti+7GjKD2TeB4ogxO/nSjW4LY\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 70425,
		"path": "../public/media/royal/dog-bulldog-puppy.jpg"
	},
	"/media/royal/dog-calm.jpg": {
		"type": "image/jpeg",
		"etag": "\"b7c1-eJtX1MWTPUJNvZRt4cTmIFEoKmA\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 47041,
		"path": "../public/media/royal/dog-calm.jpg"
	},
	"/media/royal/dog-cardiac.jpg": {
		"type": "image/jpeg",
		"etag": "\"bfeb-CxbzlGRjkFS7rslHcjxE2+kKv+I\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 49131,
		"path": "../public/media/royal/dog-cardiac.jpg"
	},
	"/media/royal/dog-cavalier-king-charles-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11b2a-ahz5ljLOpbfv22cdcE8grV9yFh0\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 72490,
		"path": "../public/media/royal/dog-cavalier-king-charles-adult.jpg"
	},
	"/media/royal/dog-cavalier-king-charles-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1181d-KUyNRjgwqMv4SE+w6QbJZqqJ6eY\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 71709,
		"path": "../public/media/royal/dog-cavalier-king-charles-puppy.jpg"
	},
	"/media/royal/dog-chihuahua-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"10efa-YhHdGsL11M0HcjzoqtVc4KP8eqU\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 69370,
		"path": "../public/media/royal/dog-chihuahua-adult.jpg"
	},
	"/media/royal/dog-chihuahua-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1166d-CxYFgK2kxAr5x72gWa07JhHZVe0\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 71277,
		"path": "../public/media/royal/dog-chihuahua-puppy.jpg"
	},
	"/media/royal/dog-cocker-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"114e0-oj0v0tTcCYXAACBN8f1ffMujkr4\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 70880,
		"path": "../public/media/royal/dog-cocker-adult.jpg"
	},
	"/media/royal/dog-cocker-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"10fbb-RotsojeS/beRUBZVHmXQk8tAZSY\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 69563,
		"path": "../public/media/royal/dog-cocker-puppy.jpg"
	},
	"/media/royal/dog-dachshund-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11d42-a3yMkFbLxMp2rZurUjrGORWG6q8\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 73026,
		"path": "../public/media/royal/dog-dachshund-adult.jpg"
	},
	"/media/royal/dog-dachshund-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"119d8-z+eHXjeL2rMEFJ/gYlzkH8xtFCo\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 72152,
		"path": "../public/media/royal/dog-dachshund-puppy.jpg"
	},
	"/media/royal/dog-dalmatian-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11f69-93gPFrJuatxYeICAwyNUEq6duOs\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 73577,
		"path": "../public/media/royal/dog-dalmatian-adult.jpg"
	},
	"/media/royal/dog-dalmatian-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"11757-cZH6d/32PlpV6T+IoIxbTJGrAhU\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 71511,
		"path": "../public/media/royal/dog-dalmatian-puppy.jpg"
	},
	"/media/royal/dog-dental-dog-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"d05b-3co8OAcmnm+ShIJ68ONIx8EfYRc\"",
		"mtime": "2026-12-16T21:59:47.473Z",
		"size": 53339,
		"path": "../public/media/royal/dog-dental-dog-dry.jpg"
	},
	"/media/royal/dog-dental-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"c329-u3HaKCAbdDzGPYFUyKTouIrgMYU\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 49961,
		"path": "../public/media/royal/dog-dental-small-dog.jpg"
	},
	"/media/royal/dog-early-renal.jpg": {
		"type": "image/jpeg",
		"etag": "\"c300-JGxJ3kk/djAVL8ffri/w1mho/OY\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 49920,
		"path": "../public/media/royal/dog-early-renal.jpg"
	},
	"/media/royal/dog-french-bulldog-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1169b-g4N+yMLhQDcJOAdO+El6Qip3Rrw\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 71323,
		"path": "../public/media/royal/dog-french-bulldog-adult.jpg"
	},
	"/media/royal/dog-french-bulldog-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1137c-kQdjYd4AJKHhpjTaoZq5slZppbU\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 70524,
		"path": "../public/media/royal/dog-french-bulldog-puppy.jpg"
	},
	"/media/royal/dog-gastrointestinal-high-fibre.jpg": {
		"type": "image/jpeg",
		"etag": "\"ce44-GcCP2UG90V3jlzYbsFHYTqDz85g\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 52804,
		"path": "../public/media/royal/dog-gastrointestinal-high-fibre.jpg"
	},
	"/media/royal/dog-gastrointestinal-low-fat-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"cb57-u0wyytFhfdTq5ybavVdxt7uulws\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 52055,
		"path": "../public/media/royal/dog-gastrointestinal-low-fat-small-dog.jpg"
	},
	"/media/royal/dog-gastrointestinal-low-fat.jpg": {
		"type": "image/jpeg",
		"etag": "\"cd78-/G18T7DLI0iLjdN8ZyGubITZ6Qk\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 52600,
		"path": "../public/media/royal/dog-gastrointestinal-low-fat.jpg"
	},
	"/media/royal/dog-gastrointestinal-moderate-calorie.jpg": {
		"type": "image/jpeg",
		"etag": "\"d099-RfLsWxnvcG597/rWijvXbb9x4I0\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 53401,
		"path": "../public/media/royal/dog-gastrointestinal-moderate-calorie.jpg"
	},
	"/media/royal/dog-gastrointestinal-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"ce01-pNPLsHDbaVunxQi61qz+vxjANUo\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 52737,
		"path": "../public/media/royal/dog-gastrointestinal-puppy.jpg"
	},
	"/media/royal/dog-gastrointestinal.jpg": {
		"type": "image/jpeg",
		"etag": "\"ca0e-HS/yu2Wyk84MyJzOT5yUpYUtFZY\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 51726,
		"path": "../public/media/royal/dog-gastrointestinal.jpg"
	},
	"/media/royal/dog-german-shepherd-5-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"1261c-Y9ilwqPa+NN2FK12M0CLNNWuLCA\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 75292,
		"path": "../public/media/royal/dog-german-shepherd-5-2b.jpg"
	},
	"/media/royal/dog-german-shepherd-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"11b37-9boBTS+Vf4fHbJypD8O4okS+bR8\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 72503,
		"path": "../public/media/royal/dog-german-shepherd-puppy.jpg"
	},
	"/media/royal/dog-giant-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"f32c-ywO5J7+tEfrh3HOU7powf3hCwac\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 62252,
		"path": "../public/media/royal/dog-giant-adult.jpg"
	},
	"/media/royal/dog-golden-retriever-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11d3e-y2gSrJx1JGUMW6v9mkUdAGED+hE\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 73022,
		"path": "../public/media/royal/dog-golden-retriever-adult.jpg"
	},
	"/media/royal/dog-golden-retriever-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"114e9-YfMNhtZOQCrBAeM2un0G/+ZHGpY\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 70889,
		"path": "../public/media/royal/dog-golden-retriever-puppy.jpg"
	},
	"/media/royal/dog-great-dane-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1126e-FmWlR0JS0KOZaxEG+a0gbv3B0nc\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 70254,
		"path": "../public/media/royal/dog-great-dane-adult.jpg"
	},
	"/media/royal/dog-hepatic.jpg": {
		"type": "image/jpeg",
		"etag": "\"bf85-AyxRaSChJ2PolHKjo6ttnycn2Lk\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 49029,
		"path": "../public/media/royal/dog-hepatic.jpg"
	},
	"/media/royal/dog-hypoallergenic-2b-satiety-small-dogs.jpg": {
		"type": "image/jpeg",
		"etag": "\"c59e-VopiLrbDX/htWzdAT00uIHaqR5Y\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 50590,
		"path": "../public/media/royal/dog-hypoallergenic-2b-satiety-small-dogs.jpg"
	},
	"/media/royal/dog-hypoallergenic-2b-satiety.jpg": {
		"type": "image/jpeg",
		"etag": "\"c9b7-3JmO2Tt75qjywS1x/pYO3pX+nDo\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 51639,
		"path": "../public/media/royal/dog-hypoallergenic-2b-satiety.jpg"
	},
	"/media/royal/dog-hypoallergenic-moderate-calorie.jpg": {
		"type": "image/jpeg",
		"etag": "\"cfd2-UyW7wJ7CDvyEsqGoTuG9MYg0wkk\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 53202,
		"path": "../public/media/royal/dog-hypoallergenic-moderate-calorie.jpg"
	},
	"/media/royal/dog-hypoallergenic-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"c30a-lIOcRZ2UAJMRaEEEbptBzerkJC0\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 49930,
		"path": "../public/media/royal/dog-hypoallergenic-puppy.jpg"
	},
	"/media/royal/dog-hypoallergenic-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"c714-vl8NN64TxTVPdsX07xbczKdAjj8\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 50964,
		"path": "../public/media/royal/dog-hypoallergenic-small-dog.jpg"
	},
	"/media/royal/dog-jack-russell-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"114d4-M4UxNf7noHy/veKlYaTqGXF//bc\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 70868,
		"path": "../public/media/royal/dog-jack-russell-adult.jpg"
	},
	"/media/royal/dog-junior-giant.jpg": {
		"type": "image/jpeg",
		"etag": "\"13b2c-xUVGBErHZD5Ggj18bht6JYqhP48\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 80684,
		"path": "../public/media/royal/dog-junior-giant.jpg"
	},
	"/media/royal/dog-labrador-retriever-5-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"11889-ty/7TUaw6VWuoj+eb5UuTfHRqNo\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 71817,
		"path": "../public/media/royal/dog-labrador-retriever-5-2b.jpg"
	},
	"/media/royal/dog-labrador-retriever-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1134c-PVuJqX9+L6FMCoQsysp/5Suan9A\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 70476,
		"path": "../public/media/royal/dog-labrador-retriever-adult.jpg"
	},
	"/media/royal/dog-labrador-retriever-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"110e0-wIeYIHysOn88Cd7vf76+zdwkfHc\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 69856,
		"path": "../public/media/royal/dog-labrador-retriever-puppy.jpg"
	},
	"/media/royal/dog-labrador-retriever-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"11789-ZnlL2zjRnFUJnvCn5cbB91e8010\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 71561,
		"path": "../public/media/royal/dog-labrador-retriever-sterilised.jpg"
	},
	"/media/royal/dog-maltese-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11133-uAEXEs6FBv1wOHIa/PrS37OS1+o\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 69939,
		"path": "../public/media/royal/dog-maltese-adult.jpg"
	},
	"/media/royal/dog-marigold-variant.jpg": {
		"type": "image/jpeg",
		"etag": "\"1215d-k9KT+XmDCm/D6rURKL6dayvO2Oo\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 74077,
		"path": "../public/media/royal/dog-marigold-variant.jpg"
	},
	"/media/royal/dog-mature-consult-large-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"cd29-FhsL+oGNtREUcpG8tY6fk4uJZ9E\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 52521,
		"path": "../public/media/royal/dog-mature-consult-large-dog.jpg"
	},
	"/media/royal/dog-mature-consult-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"c086-c+KreSFLJ4wVfn3MHvSuN690Ix0\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 49286,
		"path": "../public/media/royal/dog-mature-consult-small-dog.jpg"
	},
	"/media/royal/dog-mature-consult.jpg": {
		"type": "image/jpeg",
		"etag": "\"cace-sxP2XShxqoiFUMVguPsSJvlXgEo\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 51918,
		"path": "../public/media/royal/dog-mature-consult.jpg"
	},
	"/media/royal/dog-maxi-adult-5-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"ef82-SUQvNVHyHgjzrTN7cip18tR6NSU\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 61314,
		"path": "../public/media/royal/dog-maxi-adult-5-2b.jpg"
	},
	"/media/royal/dog-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"c9c1-BByYdIdnYGt9xlDWZr1MsyKfCfc\"",
		"mtime": "2026-12-16T21:59:47.477Z",
		"size": 51649,
		"path": "../public/media/royal/dog-hypoallergenic.jpg"
	},
	"/media/royal/dog-maxi-ageing-8-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"f8c1-j/FGN9mJYgs8kaTJM3eygw7d1nk\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 63681,
		"path": "../public/media/royal/dog-maxi-ageing-8-2b.jpg"
	},
	"/media/royal/dog-maxi-dermacomfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"1029f-EqPC5k+46fSNd0ZMNjyjZ9hgQc4\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 66207,
		"path": "../public/media/royal/dog-maxi-dermacomfort.jpg"
	},
	"/media/royal/dog-maxi-digestive-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"10827-VNmksynkCWo8EXVz4z80orHJ0lA\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 67623,
		"path": "../public/media/royal/dog-maxi-digestive-care.jpg"
	},
	"/media/royal/dog-maxi-joint-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"11122-X35Z/TVKN7bqM8YEuKKA7ZkObck\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 69922,
		"path": "../public/media/royal/dog-maxi-joint-care.jpg"
	},
	"/media/royal/dog-maxi-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"11282-FMEYKvOh0cs8L5yyL7A1nUpizuM\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 70274,
		"path": "../public/media/royal/dog-maxi-light-weight-care.jpg"
	},
	"/media/royal/dog-maxi-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"1076c-d3JTqPbipqzCgRz6xxDJb7QLR1E\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 67436,
		"path": "../public/media/royal/dog-maxi-sterilised.jpg"
	},
	"/media/royal/dog-medium-adult-7-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"f65c-nsel55OW8pN9KOBGR76IQtbQsdI\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 63068,
		"path": "../public/media/royal/dog-medium-adult-7-2b.jpg"
	},
	"/media/royal/dog-medium-dental-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"10a27-JRsFjRw3wHqqDGn2bLCcthUIX6o\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 68135,
		"path": "../public/media/royal/dog-medium-dental-care.jpg"
	},
	"/media/royal/dog-medium-dermacomfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"106e3-jZAUVIY/5+MXI1xx9p5Gxwk0cBM\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 67299,
		"path": "../public/media/royal/dog-medium-dermacomfort.jpg"
	},
	"/media/royal/dog-medium-digestive-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"fae1-dtrcMyMScIYuumTdS27itrocC/A\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 64225,
		"path": "../public/media/royal/dog-medium-digestive-care.jpg"
	},
	"/media/royal/dog-medium-ageing-10-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"1036d-RZrhdcvNCf3PgXJb9Ryt2jauaco\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 66413,
		"path": "../public/media/royal/dog-medium-ageing-10-2b.jpg"
	},
	"/media/royal/dog-medium-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"114c4-PK/uzRWbkgE2u1DpNz/wAOBlMI4\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 70852,
		"path": "../public/media/royal/dog-medium-light-weight-care.jpg"
	},
	"/media/royal/dog-mini-adult-8-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"e4bf-a6pXgaH4B9lBPJfOlLHBPy2ujXs\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 58559,
		"path": "../public/media/royal/dog-mini-adult-8-2b.jpg"
	},
	"/media/royal/dog-medium-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"10623-J3/apEqlaiHJOqIIjxwhXPMB6w8\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 67107,
		"path": "../public/media/royal/dog-medium-sterilised.jpg"
	},
	"/media/royal/dog-mini-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"e5ce-MI5S8Btbf/5zqO+/uixa/sX45/I\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 58830,
		"path": "../public/media/royal/dog-mini-adult.jpg"
	},
	"/media/royal/dog-mini-ageing-12-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"ed75-oXRLPkGaENbsLryX9qdmyVAI96k\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 60789,
		"path": "../public/media/royal/dog-mini-ageing-12-2b.jpg"
	},
	"/media/royal/dog-mini-dermacomfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"fcac-rV+sBprnCAMgKj+XwdpM106kZ+A\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 64684,
		"path": "../public/media/royal/dog-mini-dermacomfort.jpg"
	},
	"/media/royal/dog-mini-dental-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"108c6-ZwjHIDu2/MAEF1WPu8GuJlTB/Gc\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 67782,
		"path": "../public/media/royal/dog-mini-dental-care.jpg"
	},
	"/media/royal/dog-mini-digestive-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"f851-/ILwEprKbix1H2kx/LnvZssIjtw\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 63569,
		"path": "../public/media/royal/dog-mini-digestive-care.jpg"
	},
	"/media/royal/dog-mini-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"110bb-Vwz/dhtQI+SXolhO8LseAg26lMs\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 69819,
		"path": "../public/media/royal/dog-mini-light-weight-care.jpg"
	},
	"/media/royal/dog-mini-urinary-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"102df-moixPQp2DC4GfHJrTGGvkcIsER0\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 66271,
		"path": "../public/media/royal/dog-mini-urinary-care.jpg"
	},
	"/media/royal/dog-mini-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"10263-YiXxXwiwz0gRopqGaqeKgONFXNU\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 66147,
		"path": "../public/media/royal/dog-mini-sterilised.jpg"
	},
	"/media/royal/dog-mobility-support.jpg": {
		"type": "image/jpeg",
		"etag": "\"c985-88aLepwox8AtMRntWHzpQaxjwVg\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 51589,
		"path": "../public/media/royal/dog-mobility-support.jpg"
	},
	"/media/royal/dog-miniature-schnauzer-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"125a2-s+NKVkf9Rk2oYLxo70MU1dGhGE4\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 75170,
		"path": "../public/media/royal/dog-miniature-schnauzer-adult.jpg"
	},
	"/media/royal/dog-medium-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"105c7-m2AIO0lNMvptJMfG7aBBjtELwq8\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 67015,
		"path": "../public/media/royal/dog-medium-adult.jpg"
	},
	"/media/royal/dog-neutered-adult-large-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"cb0f-cZ2E19keis4mGePp0pgcFDcTxg0\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 51983,
		"path": "../public/media/royal/dog-neutered-adult-large-dog.jpg"
	},
	"/media/royal/dog-neutered-adult-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"bc62-bzzg1bpi7B0jheGBMLBm23vVjvQ\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 48226,
		"path": "../public/media/royal/dog-neutered-adult-small-dog.jpg"
	},
	"/media/royal/dog-neutered-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"c8d3-SzqsuS+BTxCZ/oZNdMRsChPiIUk\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 51411,
		"path": "../public/media/royal/dog-neutered-adult.jpg"
	},
	"/media/royal/dog-neutered-junior-large-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"bf6c-N38M7Mt7Evmr9tn/Kp+t+PNpFc0\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 49004,
		"path": "../public/media/royal/dog-neutered-junior-large-dog.jpg"
	},
	"/media/royal/dog-neutered-junior.jpg": {
		"type": "image/jpeg",
		"etag": "\"badd-usWDBa36HC94xVLIEq+cn0AAOMo\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 47837,
		"path": "../public/media/royal/dog-neutered-junior.jpg"
	},
	"/media/royal/dog-pomeranian-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11a92-lt3Gec1bTtuMSSEkKROeddLAEH0\"",
		"mtime": "2026-12-16T21:59:47.481Z",
		"size": 72338,
		"path": "../public/media/royal/dog-pomeranian-adult.jpg"
	},
	"/media/royal/dog-poodle-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1181f-TUQJeXdQrFT9JN/qWHKZLIbyMZQ\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 71711,
		"path": "../public/media/royal/dog-poodle-adult.jpg"
	},
	"/media/royal/dog-pug-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11165-Jly/ya4HGrQ1D2bAnsKjPpbrXuY\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 69989,
		"path": "../public/media/royal/dog-pug-adult.jpg"
	},
	"/media/royal/dog-pug-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"10df8-AJ3AfzRm9Em4Ld0gtbbGStGUEFU\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 69112,
		"path": "../public/media/royal/dog-pug-puppy.jpg"
	},
	"/media/royal/dog-puppy-giant.jpg": {
		"type": "image/jpeg",
		"etag": "\"12f95-ifO1EaiUg0WcYxNQaDv7s6kVtLI\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 77717,
		"path": "../public/media/royal/dog-puppy-giant.jpg"
	},
	"/media/royal/dog-puppy-maxi.jpg": {
		"type": "image/jpeg",
		"etag": "\"1346b-84PKg2+Iy5aDhU7jy7ex/1EQrto\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 78955,
		"path": "../public/media/royal/dog-puppy-maxi.jpg"
	},
	"/media/royal/dog-puppy-mini.jpg": {
		"type": "image/jpeg",
		"etag": "\"13115-D36Z9s3L0pbswkDvvRKF0R5hfk0\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 78101,
		"path": "../public/media/royal/dog-puppy-mini.jpg"
	},
	"/media/royal/dog-puppy-medium.jpg": {
		"type": "image/jpeg",
		"etag": "\"1340f-nAQw78t7NWuONmD+6Aqv4AuM4JU\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 78863,
		"path": "../public/media/royal/dog-puppy-medium.jpg"
	},
	"/media/royal/dog-renal-2b-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"d196-OYGDZ8Uv+/mVkKx/BY3jH7ZwlM8\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 53654,
		"path": "../public/media/royal/dog-renal-2b-hypoallergenic.jpg"
	},
	"/media/royal/dog-puppy-x-small.jpg": {
		"type": "image/jpeg",
		"etag": "\"121ec-pM9dw1nNZ6m3M3ikdKVMmI7e+R4\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 74220,
		"path": "../public/media/royal/dog-puppy-x-small.jpg"
	},
	"/media/royal/dog-renal-2b-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"c769-YAg7oBOdQpiIJjKGsc6Rlt3I/wg\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 51049,
		"path": "../public/media/royal/dog-renal-2b-mobility.jpg"
	},
	"/media/royal/dog-renal-select.jpg": {
		"type": "image/jpeg",
		"etag": "\"c510-JChRzgAJh34H5RC4sjkGrSxhKA4\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 50448,
		"path": "../public/media/royal/dog-renal-select.jpg"
	},
	"/media/royal/dog-renal-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"bcc3-rxfYt7USnDXkY7lIr64GvR3iwOE\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 48323,
		"path": "../public/media/royal/dog-renal-small-dog.jpg"
	},
	"/media/royal/dog-renal-special.jpg": {
		"type": "image/jpeg",
		"etag": "\"c606-AwlKzUWf+PlBrnB/WwruS1ka1hs\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 50694,
		"path": "../public/media/royal/dog-renal-special.jpg"
	},
	"/media/royal/dog-renal.jpg": {
		"type": "image/jpeg",
		"etag": "\"c13d-8B8E4FzM3wXbuMx3QMqhA0UHUzA\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 49469,
		"path": "../public/media/royal/dog-renal.jpg"
	},
	"/media/royal/dog-rottweiler-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11729-nf9Y63raf+cD+r7N8+jREALqPFY\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 71465,
		"path": "../public/media/royal/dog-rottweiler-adult.jpg"
	},
	"/media/royal/dog-rottweiler-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"11833-+NpdcHspMwYosUXpsJ1gxDJxF6k\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 71731,
		"path": "../public/media/royal/dog-rottweiler-puppy.jpg"
	},
	"/media/royal/dog-satiety-2b-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"c582-6pheg/YhbIRaSqE6/kt2+ULIJbQ\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 50562,
		"path": "../public/media/royal/dog-satiety-2b-mobility.jpg"
	},
	"/media/royal/dog-satiety-weight-management-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"c5d5-EihOxGmbJtf2BhmerCnNGxakTIk\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 50645,
		"path": "../public/media/royal/dog-satiety-weight-management-small-dog.jpg"
	},
	"/media/royal/dog-satiety-weight-management.jpg": {
		"type": "image/jpeg",
		"etag": "\"c870-mJP7VewgpYrYu4gGno1XFbx0m1A\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 51312,
		"path": "../public/media/royal/dog-satiety-weight-management.jpg"
	},
	"/media/royal/dog-schnauzer-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"11fb9-Zz2mu/S/u6by6GCiBVj3sDZIr/A\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 73657,
		"path": "../public/media/royal/dog-schnauzer-puppy.jpg"
	},
	"/media/royal/dog-sensitivity-control.jpg": {
		"type": "image/jpeg",
		"etag": "\"c904-rfWZsakyLE8mdwToqmb6oEqDRAc\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 51460,
		"path": "../public/media/royal/dog-sensitivity-control.jpg"
	},
	"/media/royal/dog-shih-tzu-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11427-kfcqpHLqP1H2GD4og5Go3QvpJdA\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 70695,
		"path": "../public/media/royal/dog-shih-tzu-adult.jpg"
	},
	"/media/royal/dog-skin-care-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"bf04-2G8YpQdPOX0UwRZR7q6CI+x8BzE\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 48900,
		"path": "../public/media/royal/dog-skin-care-small-dog.jpg"
	},
	"/media/royal/dog-starter-mother-26-babydog-giant.jpg": {
		"type": "image/jpeg",
		"etag": "\"13a2b-qnHRrlxEEGSXgan2hqT88QReVCo\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 80427,
		"path": "../public/media/royal/dog-starter-mother-26-babydog-giant.jpg"
	},
	"/media/royal/dog-starter-mother-26-babydog-medium.jpg": {
		"type": "image/jpeg",
		"etag": "\"13c2e-o5TmxHzuHP2LGm5s94eYGohs/o0\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 80942,
		"path": "../public/media/royal/dog-starter-mother-26-babydog-medium.jpg"
	},
	"/media/royal/dog-starter-mother-26-babydog-maxi.jpg": {
		"type": "image/jpeg",
		"etag": "\"14654-ZMZP7L3n8iuRcIvnNQzY9Nc+FeQ\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 83540,
		"path": "../public/media/royal/dog-starter-mother-26-babydog-maxi.jpg"
	},
	"/media/royal/dog-starter-mother-26-babydog-mini.jpg": {
		"type": "image/jpeg",
		"etag": "\"1331f-7paRwyrWuLp8qhz5w/DxstBGlUQ\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 78623,
		"path": "../public/media/royal/dog-starter-mother-26-babydog-mini.jpg"
	},
	"/media/royal/dog-shih-tzu-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1195f-6g2XLXqnUvnM6eka1nyME2KWRGM\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 72031,
		"path": "../public/media/royal/dog-shih-tzu-puppy.jpg"
	},
	"/media/royal/dog-skin-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"d1da-1AW4NaeIGmhRiJwSD6eUpITbxY4\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 53722,
		"path": "../public/media/royal/dog-skin-care.jpg"
	},
	"/media/royal/dog-urinary-so-moderate-calorie.jpg": {
		"type": "image/jpeg",
		"etag": "\"d7d8-6XLjtECY82w+CyQOwOPtUs+1x28\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 55256,
		"path": "../public/media/royal/dog-urinary-so-moderate-calorie.jpg"
	},
	"/media/royal/dog-urinary-so-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"c8fa-pIGYBRuZHbYtJH9oKG3+QJ47CVc\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 51450,
		"path": "../public/media/royal/dog-urinary-so-small-dog.jpg"
	},
	"/media/royal/dog-urinary-so-ageing-7-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"d011-R/hOdQJ3UitSRTFQKHczxO95CA0\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 53265,
		"path": "../public/media/royal/dog-urinary-so-ageing-7-2b.jpg"
	},
	"/media/royal/dog-urinary-so.jpg": {
		"type": "image/jpeg",
		"etag": "\"d260-5TZkdUo+a2/1WqN7+sKNsGx+ppA\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 53856,
		"path": "../public/media/royal/dog-urinary-so.jpg"
	},
	"/media/royal/dog-urinary-uc.jpg": {
		"type": "image/jpeg",
		"etag": "\"cc88-lAmqhsbwBq/bgZRGbo2i6S0iqrk\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 52360,
		"path": "../public/media/royal/dog-urinary-uc.jpg"
	},
	"/media/royal/dog-west-highland-white-terrier-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11540-1a8D+GHWXvCFAZqO4PGdqxnC9d8\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 70976,
		"path": "../public/media/royal/dog-west-highland-white-terrier-adult.jpg"
	},
	"/media/royal/dog-x-small-adult-8-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"e424-9217JOlx8aSFuscARTkDNAjIH78\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 58404,
		"path": "../public/media/royal/dog-x-small-adult-8-2b.jpg"
	},
	"/media/royal/dog-x-small-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"df65-SyXDhbZg94AFtuFYpXuDtQ9ZLYg\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 57189,
		"path": "../public/media/royal/dog-x-small-adult.jpg"
	},
	"/media/royal/dog-x-small-ageing-12-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"e993-rlO0HQ1YLWdeqcKhoftxqQjzT20\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 59795,
		"path": "../public/media/royal/dog-x-small-ageing-12-2b.jpg"
	},
	"/media/royal/dog-x-small-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"10c0c-XwxJUso++YxMtyWU5MaRs6j9UiQ\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 68620,
		"path": "../public/media/royal/dog-x-small-light-weight-care.jpg"
	},
	"/media/royal/dog-yorkshire-terrier-8-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"11d2a-PNc3WQfygg+2eEAlTkh7PGcCbMY\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 73002,
		"path": "../public/media/royal/dog-yorkshire-terrier-8-2b.jpg"
	},
	"/media/royal/dog-yorkshire-terrier-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11750-MaDK3yq7nh9/VPVuYRSmAs6s/WM\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 71504,
		"path": "../public/media/royal/dog-yorkshire-terrier-adult.jpg"
	},
	"/media/royal/dog-urinary-so-2b-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"d3e6-aJZ8zEiOCgIEeEWXLpu8MqhWm9g\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 54246,
		"path": "../public/media/royal/dog-urinary-so-2b-hypoallergenic.jpg"
	},
	"/media/royal/dog-urinary-so-2b-satiety.jpg": {
		"type": "image/jpeg",
		"etag": "\"cf01-MqW5AKfnvXnCunc6QYnCEsJw3kA\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 52993,
		"path": "../public/media/royal/dog-urinary-so-2b-satiety.jpg"
	},
	"/media/royal/dog-standard.jpg": {
		"type": "image/jpeg",
		"etag": "\"1215d-k9KT+XmDCm/D6rURKL6dayvO2Oo\"",
		"mtime": "2026-12-16T21:59:47.485Z",
		"size": 74077,
		"path": "../public/media/royal/dog-standard.jpg"
	},
	"/media/royal/dog-yorkshire-terrier-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"11968-hvhri7boURV5ME2tS9FGDzIzBn8\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 72040,
		"path": "../public/media/royal/dog-yorkshire-terrier-puppy.jpg"
	},
	"/site/fonts/vazirmatn-arabic-400.woff2": {
		"type": "font/woff2",
		"etag": "\"5260-dwPyiBtwp8oSHsHihboxM/3GnpQ\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 21088,
		"path": "../public/site/fonts/vazirmatn-arabic-400.woff2"
	},
	"/site/fonts/vazirmatn-arabic-700.woff2": {
		"type": "font/woff2",
		"etag": "\"54e0-Xdn3XJ0p83u/1ib4DhO4ofpbJtM\"",
		"mtime": "2026-12-16T21:59:47.449Z",
		"size": 21728,
		"path": "../public/site/fonts/vazirmatn-arabic-700.woff2"
	},
	"/site/shop/hero-cat.webp": {
		"type": "image/webp",
		"etag": "\"218e-fMWpZfElhFWu7u1YJ4Uqadd4zVY\"",
		"mtime": "2026-12-16T21:59:47.445Z",
		"size": 8590,
		"path": "../public/site/shop/hero-cat.webp"
	},
	"/site/shop/hero-plate.jpg": {
		"type": "image/jpeg",
		"etag": "\"23f2-WD/ryLQmoivIOof1hfs0Y4diPK0\"",
		"mtime": "2026-12-16T21:59:47.449Z",
		"size": 9202,
		"path": "../public/site/shop/hero-plate.jpg"
	},
	"/__grok/install/assets/homescreen/glass-puzzle.svg": {
		"type": "image/svg+xml",
		"etag": "\"713-AP2wG8KChAGjse1Fn+f/+vDN+sQ\"",
		"mtime": "2026-12-16T21:59:47.449Z",
		"size": 1811,
		"path": "../public/__grok/install/assets/homescreen/glass-puzzle.svg"
	},
	"/__grok/install/assets/homescreen/glass-share.svg": {
		"type": "image/svg+xml",
		"etag": "\"954-jb3ATcKjqgMOYrA/4w1v21j0Jvg\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 2388,
		"path": "../public/__grok/install/assets/homescreen/glass-share.svg"
	},
	"/site/shop/hero-dog.webp": {
		"type": "image/webp",
		"etag": "\"26cc-bzlgi+X/dZrL/zlTqfZpynJku94\"",
		"mtime": "2026-12-16T21:59:47.449Z",
		"size": 9932,
		"path": "../public/site/shop/hero-dog.webp"
	},
	"/__grok/install/assets/homescreen/logo-grok.svg": {
		"type": "image/svg+xml",
		"etag": "\"423-5mXO+yh9KW40jM3to5JlWPhxNK8\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 1059,
		"path": "../public/__grok/install/assets/homescreen/logo-grok.svg"
	},
	"/__grok/install/assets/homescreen/ob-ipad.png": {
		"type": "image/png",
		"etag": "\"18dd3-wlRwrpmBImStuiu+4poVz7ANin4\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 101843,
		"path": "../public/__grok/install/assets/homescreen/ob-ipad.png"
	},
	"/__grok/install/assets/homescreen/ob-phone.png": {
		"type": "image/png",
		"etag": "\"194bc-oZradWHIHO68q2glHU0Gk5ttpWA\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 103612,
		"path": "../public/__grok/install/assets/homescreen/ob-phone.png"
	},
	"/__grok/install/assets/homescreen/plus.svg": {
		"type": "image/svg+xml",
		"etag": "\"961-sSBPunx/13vbMNAlPxb7UeO3l3A\"",
		"mtime": "2026-12-16T21:59:47.489Z",
		"size": 2401,
		"path": "../public/__grok/install/assets/homescreen/plus.svg"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region scripts/install-page.html?raw
var install_page_default = "<!DOCTYPE html>\n<html lang=\"en\" class=\"device-desktop\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width, initial-scale=1, viewport-fit=cover\"\n    />\n    <meta name=\"color-scheme\" content=\"dark\" />\n    <meta name=\"theme-color\" content=\"#000000\" />\n    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\" />\n    <meta name=\"apple-mobile-web-app-title\" content=\"{{APP_NAME}}\" />\n    <title>Add {{APP_NAME}} to your Home Screen</title>\n    <link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\" />\n    <link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\" />\n    <link rel=\"stylesheet\" href=\"/__grok/install/styles.css\" />\n    <script>\n      (function () {\n        var ua = navigator.userAgent || \"\";\n        var touch = navigator.maxTouchPoints || 0;\n        var isiPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1);\n        var isiPhone = /iPhone|iPod/.test(ua);\n        var isIOS = isiPhone || isiPad;\n        var isAndroid = /Android/i.test(ua);\n        var isAndroidPhone = isAndroid && /Mobile/i.test(ua);\n        var isAndroidTablet = isAndroid && !/Mobile/i.test(ua);\n        var minSide = Math.min(screen.width || 0, screen.height || 0);\n        var maxSide = Math.max(screen.width || 0, screen.height || 0);\n\n        var type = \"desktop\";\n        if (isiPhone) type = \"phone\";\n        else if (isiPad || isAndroidTablet) type = \"tablet\";\n        else if (isAndroidPhone) type = \"phone\";\n        else if (touch > 0 && minSide > 0 && minSide <= 500) type = \"phone\";\n        else if (touch > 0 && minSide > 500 && maxSide <= 1400) type = \"tablet\";\n\n        var iosMajor = null;\n        var osToken = null;\n        var safariToken = null;\n        var iphoneOs = ua.match(/iPhone OS (\\d+)[._]/);\n        var ipadOs = ua.match(/CPU OS (\\d+)[._](\\d+) like Mac OS X/);\n        var safariVer = ua.match(/Version\\/(\\d+)[._]/);\n        if (iphoneOs) osToken = parseInt(iphoneOs[1], 10);\n        else if (ipadOs) osToken = parseInt(ipadOs[1], 10);\n        if (isIOS && safariVer) safariToken = parseInt(safariVer[1], 10);\n        if (osToken != null || safariToken != null) {\n          iosMajor = Math.max(osToken || 0, safariToken || 0);\n        }\n\n        var root = document.documentElement;\n        var classes = [\"device-\" + type];\n        if (iosMajor != null) {\n          root.dataset.ios = String(iosMajor);\n          classes.push(iosMajor >= 27 ? \"ios-27-plus\" : \"ios-below-27\");\n        }\n        root.className = classes.join(\" \");\n      })();\n    <\/script>\n  </head>\n  <body>\n    <div class=\"page\">\n      <header class=\"powered\" aria-label=\"Powered by Grok\">\n        <span class=\"powered-by\">Powered by</span>\n        <span class=\"powered-brand\">\n          <img\n            class=\"grok-logo\"\n            src=\"/__grok/install/assets/homescreen/logo-grok.svg\"\n            width=\"14\"\n            height=\"14\"\n            alt=\"\"\n          />\n          <span class=\"powered-grok\">Grok</span>\n        </span>\n      </header>\n\n      <main class=\"content\">\n        <div class=\"ob\" aria-hidden=\"true\">\n          <img\n            class=\"ob-img ob-phone\"\n            src=\"/__grok/install/assets/homescreen/ob-phone.png\"\n            width=\"338\"\n            height=\"294\"\n            alt=\"\"\n          />\n          <img\n            class=\"ob-img ob-ipad\"\n            src=\"/__grok/install/assets/homescreen/ob-ipad.png\"\n            width=\"634\"\n            height=\"294\"\n            alt=\"\"\n          />\n        </div>\n\n        <section class=\"copy\">\n          <h1>Add {{APP_NAME}} to your&nbsp;Home&nbsp;Screen</h1>\n\n          <div class=\"steps\">\n            <p class=\"step step-tap step-ios27\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-puzzle.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar, then</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar, then</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n            </p>\n\n            <p class=\"step step-tap step-ios-legacy\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar</span>\n            </p>\n\n            <p class=\"step step-select\">\n              <span class=\"muted\">Select</span>\n              <span class=\"add-label\">\n                <img\n                  class=\"plus-icon\"\n                  src=\"/__grok/install/assets/homescreen/plus.svg\"\n                  width=\"16\"\n                  height=\"16\"\n                  alt=\"\"\n                />\n                <span class=\"add-text\">Add to Home Screen</span>\n              </span>\n            </p>\n          </div>\n        </section>\n      </main>\n\n      <main class=\"content content-desktop\">\n        <section class=\"copy\">\n          <h1>Open this link on your iPhone&nbsp;or&nbsp;iPad</h1>\n          <p class=\"desktop-note\">\n            This page shows how to add {{APP_NAME}} to an iOS Home Screen.\n          </p>\n          <a class=\"desktop-open\" href=\"{{APP_URL}}\">Open {{APP_NAME}}</a>\n        </section>\n      </main>\n    </div>\n  </body>\n</html>\n";
//#endregion
//#region \0virtual:grok-og-identity
var grokOgIdentity = { "site": {
	"title": "فندق",
	"card": "custom",
	"image": "/og.jpg"
} };
//#endregion
//#region scripts/grok-pwa-shared.mjs
/**
* Single source of truth for platform head chrome (PWA, extensions.js, OG),
* shared by the Vite plugin and Nitro middleware. Plain ESM so `node --test`
* and the Nitro bundler can both consume it.
*/
var DEFAULT_APP_NAME = "Grok App";
var OG_SITE_REL_PATH = "src/lib/og/site.json";
var SHARE_META_KEYS = /* @__PURE__ */ new Set([
	"og:title",
	"og:description",
	"og:image",
	"og:image:width",
	"og:image:height",
	"og:type",
	"og:url",
	"og:site_name",
	"twitter:card",
	"twitter:title",
	"twitter:image",
	"twitter:description",
	"x:game:image",
	"x:game:image:width",
	"x:game:image:height"
]);
function escapeHtml(value) {
	return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
}
/** Inverse of escapeHtml. Decode &amp; last so a single pass undoes one encode. */
function unescapeHtml(value) {
	return String(value).replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", "\"").replaceAll("&#39;", "'").replaceAll("&amp;", "&");
}
/** 6-digit hex for the og.grok.me placeholder, or "" if site.color is missing/invalid. */
function placeholderCardColor(site = {}) {
	const raw = String(site.color ?? "").trim();
	const hex = raw.startsWith("#") ? raw.slice(1) : raw;
	return /^[0-9a-fA-F]{6}$/.test(hex) ? hex : "";
}
/**
* "wild-race.grok.me" → "Wild Race". Only published app hosts encode the
* display name in the first label. Preview / guest hosts are image origins
* only — slugifying them produced internal names like "Hds Abc 3000 Xy".
*/
function appNameFromHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host.endsWith(".grok.me")) return DEFAULT_APP_NAME;
	const slug = host.split(".")[0] ?? "";
	if (!slug || slug === "www" || !/^[a-z0-9-]{1,63}$/.test(slug)) return DEFAULT_APP_NAME;
	return slug.split("-").filter(Boolean).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ") || "Grok App";
}
/** True for Vercel system domains. Envoy rewrites origin Host to these; they SSO-protect `/og.jpg`. */
function isVercelSystemHost(host) {
	return host === "vercel.app" || host.endsWith(".vercel.app") || host === "vercel.com" || host.endsWith(".vercel.com");
}
/** Hostname suitable for absolute og:image URLs. Preview guests (X-Forwarded-Host) are allowed. */
function publicAppHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host || !/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return "";
	if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return "";
	if (isVercelSystemHost(host)) return "";
	return host;
}
/**
* Published apps always use `VITE_PUBLIC_HOSTNAME` (the grok.me host the
* deployer injects). Live preview has no such env, so fall back to the
* request host / X-Forwarded-Host. Never prefer request Host on a published
* app — Envoy rewrites it to `*.vercel.app`.
*/
function resolvePublicHost(hostHeader) {
	return publicAppHost(process.env?.VITE_PUBLIC_HOSTNAME) || publicAppHost(hostHeader);
}
function isInstallQuery(url) {
	const query = String(url ?? "").split("?", 2)[1] ?? "";
	const params = new URLSearchParams(query);
	const install = params.get("install");
	const platform = (params.get("platform") ?? "").toLowerCase();
	return (install === "1" || install === "true") && platform === "ios";
}
/** Paths that can carry an app document (vs assets / API / internals). */
function isDocumentPath(pathname) {
	const path = String(pathname ?? "");
	return !path.startsWith("/__grok/") && !path.startsWith("/api/") && !path.startsWith("/@") && !path.startsWith("/node_modules") && !/\.[a-z0-9]+$/i.test(path);
}
function acceptsHtml(accept) {
	const value = String(accept ?? "");
	return value === "" || value.includes("text/html") || value.includes("*/*");
}
/** The same URL without the install-tutorial params (used as the app link). */
function stripInstallParams(url) {
	const [path = "/", query = ""] = String(url ?? "/").split("?", 2);
	const params = new URLSearchParams(query);
	params.delete("install");
	params.delete("platform");
	const rest = params.toString();
	return rest ? `${path}?${rest}` : path;
}
function renderInstallPageHtml(template, { host, url } = {}) {
	return String(template).replaceAll("{{APP_NAME}}", escapeHtml(appNameFromHost(host))).replaceAll("{{APP_URL}}", escapeHtml(stripInstallParams(url)));
}
function renderWebManifest(hostHeader) {
	const name = appNameFromHost(hostHeader);
	return JSON.stringify({
		name,
		short_name: name,
		id: "/",
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: "#000000",
		theme_color: "#000000",
		icons: [{
			src: "/__grok/icon-180.png",
			sizes: "180x180",
			type: "image/png"
		}]
	}, null, 2);
}
function grokPwaHeadTags(appName = DEFAULT_APP_NAME) {
	return [
		["manifest", "<link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\">"],
		["apple-touch-icon", "<link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\">"],
		["apple-mobile-web-app-title", `<meta name="apple-mobile-web-app-title" content="${escapeHtml(appName)}">`],
		["apple-mobile-web-app-status-bar-style", "<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">"],
		["theme-color", "<meta name=\"theme-color\" content=\"#000000\">"]
	];
}
var GROK_EXTENSIONS_SCRIPT_SRC = "https://grok.com/grok-app-builder/extensions.js";
function readGrokProjectId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_PROJECT_ID : "";
	return String(fromProcess ?? "").trim();
}
function readGrokExtensionsEnabled() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_GROK_EXTENSIONS : "";
	return String(fromProcess ?? "").trim() !== "0";
}
function readXCreator() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR : "";
	return String(fromProcess ?? "").trim();
}
function readXCreatorId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR_ID : "";
	return String(fromProcess ?? "").trim();
}
function grokXCreatorHeadTags(creator = readXCreator(), creatorId = readXCreatorId()) {
	const name = String(creator ?? "").trim();
	const id = String(creatorId ?? "").trim();
	if (!name || !id) return [];
	return [`<meta property="x:creator" content="${escapeHtml(name)}">`, `<meta property="x:creator:id" content="${escapeHtml(id)}">`];
}
/** Platform "Created with Grok" banner — injected into every HTML document. */
function grokExtensionsHeadTags(projectId = readGrokProjectId()) {
	const id = escapeHtml(projectId);
	const tags = [];
	if (projectId) tags.push(`<meta name="grok-project-id" content="${id}">`);
	if (!readGrokExtensionsEnabled()) return tags;
	tags.push(`<script src="${GROK_EXTENSIONS_SCRIPT_SRC}"${projectId ? ` data-project-id="${id}"` : ""} defer><\/script>`);
	return tags;
}
function readOgSite(cwd = process.cwd()) {
	try {
		const raw = readFileSync(join(cwd, OG_SITE_REL_PATH), "utf8");
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
	} catch {
		return {};
	}
}
/** Public path of an on-disk share card, or "" if neither file exists. */
function ogCardPublicPath(cwd = process.cwd()) {
	if (existsSync(join(cwd, "public/og.jpg"))) return "/og.jpg";
	if (existsSync(join(cwd, "public/og.png"))) return "/og.png";
	return "";
}
function detectCustomOgCard(cwd = process.cwd(), site = {}) {
	if (ogCardPublicPath(cwd)) return true;
	return siteHasCustomCard(site) || Boolean(String(site.image ?? "").trim());
}
/** Snapshot for Vite/Nitro to bake into the server bundle (Vercel has no workspace FS). */
function snapshotOgIdentity(cwd = process.cwd()) {
	const site = { ...readOgSite(cwd) };
	const disk = ogCardPublicPath(cwd);
	if (disk) {
		site.card = "custom";
		site.image = disk;
	} else {
		if (siteHasCustomCard(site)) delete site.card;
		if (site.image) delete site.image;
	}
	if (existsSync(join(cwd, "public/x-banner.jpg"))) site.banner = site.banner || "/x-banner.jpg";
	return { site };
}
function ogServiceUrl() {
	return (String(process.env?.VITE_OG_SERVICE_URL ?? "").trim() || "https://og.grok.me").replace(/\/+$/, "");
}
function titleFromDocument(html) {
	const match = String(html ?? "").match(/<title\b[^>]*>([^<]*)<\/title>/i);
	return match ? unescapeHtml(match[1]).trim() : "";
}
function resolveOgTitle(site = {}, appName = DEFAULT_APP_NAME, host = "", documentTitle = "") {
	const fromSite = String(site.title ?? "").trim();
	if (fromSite) return fromSite;
	const fromDoc = String(documentTitle ?? "").trim();
	if (fromDoc) return fromDoc;
	const fromHost = appNameFromHost(host);
	if (fromHost && fromHost !== "Grok App") return fromHost;
	return String(appName ?? "").trim() || "Grok App";
}
function siteHasCustomCard(site = {}) {
	return String(site.card ?? "").toLowerCase() === "custom";
}
/**
* Preview: public/og.jpg|png on disk.
* Vercel: the bake (`card=custom` / `image`) because the function cannot stat public/.
* Otherwise empty — caller emits the og.grok.me placeholder.
*/
function resolveOgCardAsset(site = {}, cwd = process.cwd()) {
	return ogCardPublicPath(cwd) || (detectCustomOgCard(cwd, site) ? String(site.image ?? "").trim() || "/og.jpg" : "");
}
/** Stamp `card=custom` when public/og.jpg or public/og.png is on disk. */
function applyCustomCardFromFs(site, cwd) {
	const disk = ogCardPublicPath(cwd);
	if (!disk) return site;
	return {
		...site,
		card: "custom",
		image: disk
	};
}
function grokOgHeadTags({ host = "", appName = DEFAULT_APP_NAME, site = {}, documentTitle = "", cwd = process.cwd() } = {}) {
	const title = resolveOgTitle(site, appName, host, documentTitle);
	const publicHost = resolvePublicHost(host);
	const tags = [`<meta name="twitter:card" content="summary_large_image">`, `<meta property="og:title" content="${escapeHtml(title)}">`];
	const description = String(site.description ?? "").trim();
	if (description) tags.push(`<meta property="og:description" content="${escapeHtml(description)}">`);
	if (String(site.type ?? "").toLowerCase() === "x:game") tags.push(`<meta property="og:type" content="x:game">`);
	if (publicHost) {
		const asset = resolveOgCardAsset(site, cwd);
		const custom = Boolean(asset);
		let image = custom ? `https://${publicHost}${asset.startsWith("/") ? asset : `/${asset}`}` : `${ogServiceUrl()}/v1/card.png?host=${encodeURIComponent(publicHost)}&title=${encodeURIComponent(title)}`;
		const color = !custom ? placeholderCardColor(site) : "";
		if (color) image += `&color=${encodeURIComponent(color)}`;
		tags.push(`<meta property="og:image" content="${escapeHtml(image)}">`);
		tags.push(`<meta property="og:image:width" content="1200">`);
		tags.push(`<meta property="og:image:height" content="630">`);
		const banner = String(site.banner ?? "").trim();
		if (banner) {
			const bannerUrl = `https://${publicHost}${banner.startsWith("/") ? banner : `/${banner}`}`;
			tags.push(`<meta property="x:game:image" content="${escapeHtml(bannerUrl)}">`);
			tags.push(`<meta property="x:game:image:width" content="1200">`);
			tags.push(`<meta property="x:game:image:height" content="264">`);
		}
	}
	return tags;
}
function stripGrokExtensionsScript(html) {
	return String(html).replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*\/grok-app-builder\/extensions\.js[^"']*["'][^>]*>\s*<\/script>/gi, "");
}
function stripShareMetaTags(html) {
	return String(html).replace(/<meta\b[^>]*>/gi, (tag) => {
		const attrs = [...tag.matchAll(/\b(?:property|name)\s*=\s*["']([^"']+)["']/gi)];
		for (const match of attrs) if (SHARE_META_KEYS.has(String(match[1]).toLowerCase())) return "";
		return tag;
	});
}
function insertAfterHeadOpen(html, snippet) {
	if (/<head\b[^>]*>/i.test(html)) return html.replace(/<head\b[^>]*>/i, (open) => `${open}${snippet}`);
	if (/<html\b[^>]*>/i.test(html)) return html.replace(/<html\b[^>]*>/i, (open) => `${open}<head>${snippet}</head>`);
	return `<!doctype html><html><head>${snippet}</head>${html}`;
}
function insertBeforeHeadClose(html, snippet) {
	if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${snippet}</head>`);
	return insertAfterHeadOpen(html, snippet);
}
function normalizeHeadContext(ctx = {}) {
	const cwd = ctx.cwd ?? process.cwd();
	const site = applyCustomCardFromFs(ctx.site !== void 0 ? ctx.site : snapshotOgIdentity(cwd).site, cwd);
	return {
		appName: resolveOgTitle(site, ctx.appName ?? "Grok App", ctx.host ?? ""),
		projectId: ctx.projectId ?? readGrokProjectId(),
		creator: ctx.creator ?? readXCreator(),
		creatorId: ctx.creatorId ?? readXCreatorId(),
		host: ctx.host ?? "",
		cwd,
		site
	};
}
function injectGrokPwaHead(html, ctx = {}) {
	if (typeof html !== "string") return html;
	const { site, projectId, creator, creatorId, host, cwd } = normalizeHeadContext(ctx);
	const documentTitle = titleFromDocument(html);
	const appName = resolveOgTitle(site, ctx.appName ?? "Grok App", host, documentTitle);
	let next = stripShareMetaTags(html);
	if (!readGrokExtensionsEnabled()) next = stripGrokExtensionsScript(next);
	const missing = grokPwaHeadTags(appName).filter(([key]) => {
		if (key === "manifest") return !next.includes("href=\"/__grok/manifest.webmanifest\"");
		if (key === "apple-touch-icon") return !next.includes("href=\"/__grok/icon-180.png\"");
		return !next.includes(`name="${key}"`);
	}).map(([, tag]) => tag);
	next = insertAfterHeadOpen(next, grokOgHeadTags({
		host,
		appName,
		site,
		documentTitle,
		cwd
	}).join(""));
	if (readGrokExtensionsEnabled() && !next.includes("/grok-app-builder/extensions.js")) missing.push(...grokExtensionsHeadTags(projectId));
	else if (projectId && !next.includes("name=\"grok-project-id\"")) missing.push(`<meta name="grok-project-id" content="${escapeHtml(projectId)}">`);
	if (projectId && !next.includes("property=\"grok:app_id\"") && !next.includes("property='grok:app_id'")) missing.push(`<meta property="grok:app_id" content="${escapeHtml(projectId)}">`);
	const creatorTags = grokXCreatorHeadTags(creator, creatorId);
	if (creatorTags.length > 0) {
		if (!(next.includes("property=\"x:creator\" content=") || next.includes("property='x:creator' content="))) missing.push(creatorTags[0]);
		if (!next.includes("property=\"x:creator:id\"")) missing.push(creatorTags[1]);
	}
	if (missing.length === 0) return next;
	return insertBeforeHeadClose(next, missing.join(""));
}
function findHeadClose(buf) {
	return buf.toString("latin1").search(/<\/head>/i);
}
/**
* Streaming head injector: buffers only until `</head>` (ASCII marker; never
* appears inside a UTF-8 continuation byte), overwrites share-card metas,
* then passes later chunks through so streaming SSR keeps streaming.
*/
function createHeadInjector(ctx = {}) {
	const normalized = normalizeHeadContext(ctx);
	/** @type {Buffer[]} */
	let pending = [];
	let done = false;
	const apply = (html) => injectGrokPwaHead(html, {
		appName: normalized.appName,
		projectId: normalized.projectId,
		creator: normalized.creator,
		creatorId: normalized.creatorId,
		host: normalized.host,
		cwd: normalized.cwd,
		site: normalized.site
	});
	return {
		/** @param {Uint8Array | string} chunk @returns {Buffer[]} chunks ready to emit */
		push(chunk) {
			const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
			if (done) return [buf];
			pending.push(buf);
			const joined = Buffer.concat(pending);
			const at = findHeadClose(joined);
			if (at === -1) return [];
			done = true;
			pending = [];
			const closeLen = joined.toString("latin1", at).match(/^<\/head>/i)[0].length;
			const head = apply(joined.subarray(0, at + closeLen).toString("utf8"));
			return [Buffer.concat([Buffer.from(head, "utf8"), joined.subarray(at + closeLen)])];
		},
		/** @returns {Buffer[]} whatever is still buffered (no `</head>` seen) */
		flush() {
			if (done || pending.length === 0) return [];
			const rest = Buffer.concat(pending);
			pending = [];
			done = true;
			return [Buffer.from(apply(rest.toString("utf8")), "utf8")];
		}
	};
}
//#endregion
//#region server/middleware/grok-pwa.ts
/**
* Deployed-app (Nitro) half of the platform PWA chrome. Auto-registered as
* global h3 middleware because vite.config.ts sets `serverDir: "./server"` —
* without that option Nitro v3 never scans this directory.
*
* - `?install=1&platform=ios` on a document path → the Home Screen tutorial,
*   bundled into the server build via `?raw` (the public/ directory is CDN
*   static output on Vercel and not readable from the function).
* - `/__grok/manifest.webmanifest` → per-app-named manifest (kept out of
*   public/ so this dynamic response is the only one).
* - Other HTML documents → stream-inject PWA + OG head tags at `</head>`.
*   OG identity is baked via `virtual:grok-og-identity` at `vite build`
*   (this function cannot read `src/lib/og/site.json` or `public/og.jpg`).
*   This must be a middleware transforming `next()`: h3 discards the `response`
*   runtime hook's return value, and `render:html` does not exist in Nitro v3.
*/
function requestHost(event) {
	return event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
}
function injectHeadStreaming(response, host) {
	const injector = createHeadInjector({
		host,
		site: grokOgIdentity.site
	});
	const transformed = response.body.pipeThrough(new TransformStream({
		transform(chunk, controller) {
			for (const out of injector.push(chunk)) controller.enqueue(out);
		},
		flush(controller) {
			for (const out of injector.flush()) controller.enqueue(out);
		}
	}));
	const headers = new Headers(response.headers);
	headers.delete("content-length");
	return new Response(transformed, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
}
async function grokPwaMiddleware(event, next) {
	if ((event.req.method ?? "GET").toUpperCase() !== "GET") return next();
	const path = event.url.pathname;
	const urlWithQuery = path + event.url.search;
	if (path === "/__grok/manifest.webmanifest" || path === "/__grok/manifest.json") return new Response(renderWebManifest(requestHost(event)), { headers: {
		"content-type": "application/manifest+json; charset=utf-8",
		"cache-control": "no-cache"
	} });
	if (isInstallQuery(urlWithQuery) && isDocumentPath(path) && acceptsHtml(event.req.headers.get("accept"))) {
		const html = renderInstallPageHtml(install_page_default, {
			host: requestHost(event),
			url: urlWithQuery
		});
		return new Response(html, { headers: {
			"content-type": "text/html; charset=utf-8",
			"cache-control": "no-cache"
		} });
	}
	if (!isDocumentPath(path)) return next();
	const result = await next();
	if (result instanceof Response && result.body && String(result.headers.get("content-type") ?? "").includes("text/html") && !result.headers.get("content-encoding")) return injectHeadStreaming(result, requestHost(event));
	return result;
}
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_IO091Z = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_IO091Z
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default), toEventHandler(grokPwaMiddleware)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
