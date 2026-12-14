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
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 1446,
		"path": "../public/apple-touch-icon.png"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"639-CD+dG+HSIkfLB0aXw93vLWkQUQ0\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 1593,
		"path": "../public/favicon.png"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"196-hHJm7L1cfFg2t/EAeauU44j5kGs\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 406,
		"path": "../public/favicon.svg"
	},
	"/og.jpg": {
		"type": "image/jpeg",
		"etag": "\"b5ae-YjnYYigWBbkUMjRdt11Gq4vW2eo\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 46510,
		"path": "../public/og.jpg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"d3-lurnYA8DagojA+Af0ljhPDBoYmY\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 211,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"192-4NB45dBEmGmYfhOMlXNQTiPFEJM\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 402,
		"path": "../public/sitemap.xml"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bd-Pa1kOMWyLyp6um9n4vbxRUrsrI4\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 1469,
		"path": "../public/sw.js"
	},
	"/__grok/icon-180.png": {
		"type": "image/png",
		"etag": "\"5a6-7ZvydS4eyHLW4OBi2mas9vwblVk\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 1446,
		"path": "../public/__grok/icon-180.png"
	},
	"/assets/admin-UeJI3aFf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7770-mv0DPuj+ARC/DTz+wxpSaOLlioM\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 30576,
		"path": "../public/assets/admin-UeJI3aFf.js"
	},
	"/assets/api-CIwbgRpE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cf-vtYMckl6J/E/PStxEbIb6PeLPcs\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 463,
		"path": "../public/assets/api-CIwbgRpE.js"
	},
	"/assets/cart-BFcizlaG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e95-df1c/0/1FS2x6bU3FuN8ezczO4A\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 3733,
		"path": "../public/assets/cart-BFcizlaG.js"
	},
	"/assets/checkout--DP6G4JU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1be5-nkWCStgtePZHwzVwTdA+osxx/2w\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 7141,
		"path": "../public/assets/checkout--DP6G4JU.js"
	},
	"/assets/club-BHnxaK60.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ecd-zjb183OxmZ3plm2DtP4va4aGYIU\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 3789,
		"path": "../public/assets/club-BHnxaK60.js"
	},
	"/assets/index-CnB3rjqp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"653ac-gpBtfFu9pEF5PFTbFq/g3bWx3OU\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 414636,
		"path": "../public/assets/index-CnB3rjqp.js"
	},
	"/assets/media-DYB6pwOy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b-1L4m3jr/u/it/nHfYTQYvodeF7Y\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 779,
		"path": "../public/assets/media-DYB6pwOy.js"
	},
	"/assets/orders-BhODt4bm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"971-lNrhvzt92cFjqC9vjH5ErV/0bMU\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 2417,
		"path": "../public/assets/orders-BhODt4bm.js"
	},
	"/assets/preload-helper-C5Hq3Kp1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1811-DvkY7kb660mu2ELqcZZkaBY4YrA\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 6161,
		"path": "../public/assets/preload-helper-C5Hq3Kp1.js"
	},
	"/assets/product-card-CZw5kCil.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b2-FanYl6IhiHLwwYCrnG+4Zif+398\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 2482,
		"path": "../public/assets/product-card-CZw5kCil.js"
	},
	"/assets/product._id-C7eFsRPt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1752-UR/QUyr7Yr7sQBYuLmfr475eKtc\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 5970,
		"path": "../public/assets/product._id-C7eFsRPt.js"
	},
	"/assets/profile-DvlB6vsx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b65-LEz/xBSaiczhxQjKmUugux9qRG0\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 11109,
		"path": "../public/assets/profile-DvlB6vsx.js"
	},
	"/assets/register-B-egYf-9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1054-Hdd5bdjefB07mrMQCN1VdMrIOn0\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 4180,
		"path": "../public/assets/register-B-egYf-9.js"
	},
	"/assets/routes-C8YDIynF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"545-kAkkjrPjCwwEkETFpQmKMVaB+PA\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 1349,
		"path": "../public/assets/routes-C8YDIynF.js"
	},
	"/assets/shamsi-Bbu4yFwL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"468-qR0CfR2ib0pjY4f7mh9jz6ufGiw\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 1128,
		"path": "../public/assets/shamsi-Bbu4yFwL.js"
	},
	"/assets/shell-DnnwqAZX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2add-Jg5TgHO7O/L5kCdg+aCBqLp3bM8\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 10973,
		"path": "../public/assets/shell-DnnwqAZX.js"
	},
	"/assets/shop-DJX6U067.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b47-3E2sbvfGMZFOoScbPcRZMrCeyJ0\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 2887,
		"path": "../public/assets/shop-DJX6U067.js"
	},
	"/assets/signup-D8q7gQI2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e78-QTbl8Ls8iVOnhsDg52EfZbPOHJE\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 3704,
		"path": "../public/assets/signup-D8q7gQI2.js"
	},
	"/assets/store-BbgAa7yj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"537b0-fWT+sjqukG73nV5fVw26LLmnCxg\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 341936,
		"path": "../public/assets/store-BbgAa7yj.js"
	},
	"/assets/styles-Bum1yQEW.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"9311-EO+EQODXRPZ/9p88Vq3gdq9uj+4\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 37649,
		"path": "../public/assets/styles-Bum1yQEW.css"
	},
	"/assets/useNavigate-Bze5lgme.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb-rSHagWegbZznd+s0HUOlURhBDYY\"",
		"mtime": "2026-12-14T14:09:46.370Z",
		"size": 187,
		"path": "../public/assets/useNavigate-Bze5lgme.js"
	},
	"/brand/logo-en.png": {
		"type": "image/png",
		"etag": "\"7435-0Fa9qT21WVzekUU/x0TVTdHO8kA\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 29749,
		"path": "../public/brand/logo-en.png"
	},
	"/brand/logo-fa.png": {
		"type": "image/png",
		"etag": "\"58de-1FTV4iVT/w56fZj/T5lrmz5i0iU\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 22750,
		"path": "../public/brand/logo-fa.png"
	},
	"/fonts/lalezar-arabic-400.woff2": {
		"type": "font/woff2",
		"etag": "\"cba0-wRW7Quw0l54saiHJ7JNk3pH83VE\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 52128,
		"path": "../public/fonts/lalezar-arabic-400.woff2"
	},
	"/fonts/vazirmatn-arabic-400.woff2": {
		"type": "font/woff2",
		"etag": "\"5260-dwPyiBtwp8oSHsHihboxM/3GnpQ\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 21088,
		"path": "../public/fonts/vazirmatn-arabic-400.woff2"
	},
	"/fonts/vazirmatn-arabic-600.woff2": {
		"type": "font/woff2",
		"etag": "\"5520-E7ufLvap6zf548aNY9Y5sCakJTY\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 21792,
		"path": "../public/fonts/vazirmatn-arabic-600.woff2"
	},
	"/fonts/vazirmatn-arabic-700.woff2": {
		"type": "font/woff2",
		"etag": "\"54e0-Xdn3XJ0p83u/1ib4DhO4ofpbJtM\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 21728,
		"path": "../public/fonts/vazirmatn-arabic-700.woff2"
	},
	"/fonts/vazirmatn-latin-400.woff2": {
		"type": "font/woff2",
		"etag": "\"3ec4-diQosiyuwWgTcsPocEtwxA2TH4g\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 16068,
		"path": "../public/fonts/vazirmatn-latin-400.woff2"
	},
	"/shop/c-cans.jpg": {
		"type": "image/jpeg",
		"etag": "\"6c9c-dDi6UBthag7IuqngwYOSjBxMZ2c\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 27804,
		"path": "../public/shop/c-cans.jpg"
	},
	"/shop/c-cave.jpg": {
		"type": "image/jpeg",
		"etag": "\"9c10-ZBAUocu8clm3IiBJLXuzSfJhllw\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 39952,
		"path": "../public/shop/c-cave.jpg"
	},
	"/shop/c-collar.jpg": {
		"type": "image/jpeg",
		"etag": "\"5361-Rtmy6sFJVMhjIsA+mMq+RbM/UbQ\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 21345,
		"path": "../public/shop/c-collar.jpg"
	},
	"/shop/c-feather.jpg": {
		"type": "image/jpeg",
		"etag": "\"7c84-zCC88Wt6Zw0GfAyBTFIjp79r6so\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 31876,
		"path": "../public/shop/c-feather.jpg"
	},
	"/shop/c-fountain.jpg": {
		"type": "image/jpeg",
		"etag": "\"6302-3DzAFTFKf6TkG5eBSd18WU7i6DY\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 25346,
		"path": "../public/shop/c-fountain.jpg"
	},
	"/shop/c-kibble.jpg": {
		"type": "image/jpeg",
		"etag": "\"831a-uGbrDuuS3J8BX4W7R5aaTTblIew\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 33562,
		"path": "../public/shop/c-kibble.jpg"
	},
	"/shop/c-litter.jpg": {
		"type": "image/jpeg",
		"etag": "\"50a5-YXFhkdJYDYf/IgI0J3pwm/4ZE4o\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 20645,
		"path": "../public/shop/c-litter.jpg"
	},
	"/shop/c-pouch.jpg": {
		"type": "image/jpeg",
		"etag": "\"6b61-Az4jiaX05hSvZ57Eo6+MvS0atHE\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 27489,
		"path": "../public/shop/c-pouch.jpg"
	},
	"/shop/c-scratch.jpg": {
		"type": "image/jpeg",
		"etag": "\"6163-7vwmXfIW9h3IdqTJhgA1cwq0lls\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 24931,
		"path": "../public/shop/c-scratch.jpg"
	},
	"/shop/c-shampoo.jpg": {
		"type": "image/jpeg",
		"etag": "\"51c2-0ASuuA1GxBF5PmlnxXWtOPiObeA\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 20930,
		"path": "../public/shop/c-shampoo.jpg"
	},
	"/shop/c-vita.jpg": {
		"type": "image/jpeg",
		"etag": "\"540b-J4JyQp1dKnDSOwbnwqmV+eksdJU\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 21515,
		"path": "../public/shop/c-vita.jpg"
	},
	"/shop/d-bed.jpg": {
		"type": "image/jpeg",
		"etag": "\"5031-LDSQB1pTdFMgBoCDca/plo1kWeo\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 20529,
		"path": "../public/shop/d-bed.jpg"
	},
	"/shop/d-bowls.jpg": {
		"type": "image/jpeg",
		"etag": "\"85f3-UFUsh9F33wnShLJnvBZV0RNjYdM\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 34291,
		"path": "../public/shop/d-bowls.jpg"
	},
	"/shop/d-joint.jpg": {
		"type": "image/jpeg",
		"etag": "\"5b96-tmsBWDfTpYxRw+T5V1YnfBVqT8Y\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 23446,
		"path": "../public/shop/d-joint.jpg"
	},
	"/shop/d-kibble.jpg": {
		"type": "image/jpeg",
		"etag": "\"593c-Wa/nmfAHG8PJ0Ru6lJJ26nA84UI\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 22844,
		"path": "../public/shop/d-kibble.jpg"
	},
	"/shop/d-leash.jpg": {
		"type": "image/jpeg",
		"etag": "\"a5d8-ev2rmwbtk9H5si60+MyZ2leX42g\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 42456,
		"path": "../public/shop/d-leash.jpg"
	},
	"/shop/d-rope.jpg": {
		"type": "image/jpeg",
		"etag": "\"72bb-2hjLQ3CUkwtW1dkHV0nUFN0ll9c\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 29371,
		"path": "../public/shop/d-rope.jpg"
	},
	"/shop/d-shampoo.jpg": {
		"type": "image/jpeg",
		"etag": "\"5ebe-orL7062sVVAo8EaRNT4X7xw5Sh8\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 24254,
		"path": "../public/shop/d-shampoo.jpg"
	},
	"/shop/d-treat.jpg": {
		"type": "image/jpeg",
		"etag": "\"61da-2TLsEF4+noED2irw5FlFv59e5zM\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 25050,
		"path": "../public/shop/d-treat.jpg"
	},
	"/shop/hero-cat.png": {
		"type": "image/png",
		"etag": "\"1d811-rDjIhkD/So2sGAlZ2S4cpqfNfmc\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 120849,
		"path": "../public/shop/hero-cat.png"
	},
	"/shop/hero-dog.png": {
		"type": "image/png",
		"etag": "\"23671-wJ4aKzJlgZLdlbOA64SqgCfMr1g\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 145009,
		"path": "../public/shop/hero-dog.png"
	},
	"/shop/hero-plate.jpg": {
		"type": "image/jpeg",
		"etag": "\"54db-+eFeU0uo0s1/NgVkwuCTMxCsL+s\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 21723,
		"path": "../public/shop/hero-plate.jpg"
	},
	"/shop/hero.jpg": {
		"type": "image/jpeg",
		"etag": "\"7334-7BL8W/GR8JlJBO/XqbjCQ5DK+aE\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 29492,
		"path": "../public/shop/hero.jpg"
	},
	"/site/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"67a-Fa57pvE9IDV9K0HZt+RuPq7DAOk\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 1658,
		"path": "../public/site/index.html"
	},
	"/site/shop.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"558-WmXvSSxkb1II8yROPTdHAYL8+7Q\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 1368,
		"path": "../public/site/shop.html"
	},
	"/site/site.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"a07-Hsqf1yKb0wyM1lMGXDJq+0mqCk4\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 2567,
		"path": "../public/site/site.css"
	},
	"/__grok/install/styles.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a3d-VUsWOMAheo1/P30EqU5qaIkyvIQ\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 6717,
		"path": "../public/__grok/install/styles.css"
	},
	"/media/josera-dog/daily-duck.jpg": {
		"type": "image/jpeg",
		"etag": "\"17e32-8A8rU7+ir9b5pudNUbI8N9hs15Q\"",
		"mtime": "2026-12-14T14:09:47.746Z",
		"size": 97842,
		"path": "../public/media/josera-dog/daily-duck.jpg"
	},
	"/media/josera-dog/daily-menu-chicken.jpg": {
		"type": "image/jpeg",
		"etag": "\"17fac-M/bFvr+7Hxj0PD3HKjEOtmV9b+8\"",
		"mtime": "2026-12-14T14:09:47.782Z",
		"size": 98220,
		"path": "../public/media/josera-dog/daily-menu-chicken.jpg"
	},
	"/media/josera-dog/daily-menu-salmon.jpg": {
		"type": "image/jpeg",
		"etag": "\"1843d-AFpsm6tEFWHWgJmSDdWqOo67hfI\"",
		"mtime": "2026-12-14T14:09:47.786Z",
		"size": 99389,
		"path": "../public/media/josera-dog/daily-menu-salmon.jpg"
	},
	"/media/josera-dog/gastrointestinal-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"14dfc-u6P3BGSbrlEXY2ExPUb3IYOaAJY\"",
		"mtime": "2026-12-14T14:09:47.786Z",
		"size": 85500,
		"path": "../public/media/josera-dog/gastrointestinal-hund.jpg"
	},
	"/media/josera-dog/heart-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"1469a-aH36JlVI+XWNKAMDQacmc5BXVaA\"",
		"mtime": "2026-12-14T14:09:47.786Z",
		"size": 83610,
		"path": "../public/media/josera-dog/heart-hund.jpg"
	},
	"/media/josera-dog/help-liver-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"d77e-dJvLXlzXchdKSIAu+Pz4ipKO6Ds\"",
		"mtime": "2026-12-14T14:09:47.786Z",
		"size": 55166,
		"path": "../public/media/josera-dog/help-liver-hund.jpg"
	},
	"/media/josera-dog/josera-active-nature.jpg": {
		"type": "image/jpeg",
		"etag": "\"18c15-hfDaNfcScVRjAYP+5yOiMu/KYC8\"",
		"mtime": "2026-12-14T14:09:47.786Z",
		"size": 101397,
		"path": "../public/media/josera-dog/josera-active-nature.jpg"
	},
	"/media/josera-dog/josera-balance.jpg": {
		"type": "image/jpeg",
		"etag": "\"16fdc-nC+ZbOrwmk3uuz3R3exhAT4bZvQ\"",
		"mtime": "2026-12-14T14:09:47.790Z",
		"size": 94172,
		"path": "../public/media/josera-dog/josera-balance.jpg"
	},
	"/media/josera-dog/josera-ente-kartoffel.jpg": {
		"type": "image/jpeg",
		"etag": "\"18546-54GrPIPgVJfOBoeR2xlR7/cXrm4\"",
		"mtime": "2026-12-14T14:09:47.790Z",
		"size": 99654,
		"path": "../public/media/josera-dog/josera-ente-kartoffel.jpg"
	},
	"/media/josera-dog/josera-festival.jpg": {
		"type": "image/jpeg",
		"etag": "\"160da-9rvfPVuqIFOxthBqs06TYGh/FVU\"",
		"mtime": "2026-12-14T14:09:47.790Z",
		"size": 90330,
		"path": "../public/media/josera-dog/josera-festival.jpg"
	},
	"/media/josera-dog/josera-fiestaplus.jpg": {
		"type": "image/jpeg",
		"etag": "\"18047-LYIa90oJAZbmQiu3DuMP+h4wJgs\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 98375,
		"path": "../public/media/josera-dog/josera-fiestaplus.jpg"
	},
	"/media/josera-dog/josera-gefluegel-menue.jpg": {
		"type": "image/jpeg",
		"etag": "\"18ad8-VCfGJ8C9hFVzkm9u7mI/dEoXXDI\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 101080,
		"path": "../public/media/josera-dog/josera-gefluegel-menue.jpg"
	},
	"/media/josera-dog/josera-herring.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b4e2-5Q07c9XKlouW3Zl0NQPOvz7W/do\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 111842,
		"path": "../public/media/josera-dog/josera-herring.jpg"
	},
	"/media/josera-dog/josera-high-protein-chicken.jpg": {
		"type": "image/jpeg",
		"etag": "\"19bab-i9XFWDQf4dskDpiWecPoA8jgbs4\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 105387,
		"path": "../public/media/josera-dog/josera-high-protein-chicken.jpg"
	},
	"/media/josera-dog/josera-high-protein-sea-fish.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a050-Pe3eRuQ9m0f1aMq5QFWw8LjGqHI\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 106576,
		"path": "../public/media/josera-dog/josera-high-protein-sea-fish.jpg"
	},
	"/media/josera-dog/josera-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"165ae-ZNBVaRqOwEY9VKyK6GZf84ekgVY\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 91566,
		"path": "../public/media/josera-dog/josera-hypoallergenic.jpg"
	},
	"/media/josera-dog/josera-junior-duck-potato-relaunch25.jpg": {
		"type": "image/jpeg",
		"etag": "\"18a0b-H9s/cHC35rXr7sc8hY/zhRGsTrA\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 100875,
		"path": "../public/media/josera-dog/josera-junior-duck-potato-relaunch25.jpg"
	},
	"/media/josera-dog/josera-junior-high-protein-sea-fish.jpg": {
		"type": "image/jpeg",
		"etag": "\"18602-DMzCimdzO/WhVeqNsVpoRauFNM0\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 99842,
		"path": "../public/media/josera-dog/josera-junior-high-protein-sea-fish.jpg"
	},
	"/media/josera-dog/josera-kids.jpg": {
		"type": "image/jpeg",
		"etag": "\"173dc-PD1C0EdKwn8fEx/sBgcCWLyDwAI\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 95196,
		"path": "../public/media/josera-dog/josera-kids.jpg"
	},
	"/media/josera-dog/josera-lachs-kartoffel.jpg": {
		"type": "image/jpeg",
		"etag": "\"179af-VBIm9a481K2UWBCxybaBHUMkL9c\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 96687,
		"path": "../public/media/josera-dog/josera-lachs-kartoffel.jpg"
	},
	"/media/josera-dog/josera-lamm-batate.jpg": {
		"type": "image/jpeg",
		"etag": "\"14b04-oc1JkjVCTdFpNjmHwk/EBkLcJ8M\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 84740,
		"path": "../public/media/josera-dog/josera-lamm-batate.jpg"
	},
	"/media/josera-dog/josera-lamm-reis.jpg": {
		"type": "image/jpeg",
		"etag": "\"166f7-SHWNj9n9NKXYRREbAn4hMgZCD70\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 91895,
		"path": "../public/media/josera-dog/josera-lamm-reis.jpg"
	},
	"/media/josera-dog/josera-large-breed.jpg": {
		"type": "image/jpeg",
		"etag": "\"18336-OfMLAiTypz7S26Qvpa2H/cJEeUk\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 99126,
		"path": "../public/media/josera-dog/josera-large-breed.jpg"
	},
	"/media/josera-dog/josera-mini-herring.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a5fc-FbNZgPJiqun/ND1pFY1390j0KHc\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 108028,
		"path": "../public/media/josera-dog/josera-mini-herring.jpg"
	},
	"/media/josera-dog/josera-mini-lamb-sweet-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"1808b-2wn9o6dtdAwCwLHai2r79qj2sJs\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 98443,
		"path": "../public/media/josera-dog/josera-mini-lamb-sweet-potato.jpg"
	},
	"/media/josera-dog/josera-mini-senior-chicken-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"166b5-yAMztD0RjUwkUfkjDmzE0s4ECEg\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 91829,
		"path": "../public/media/josera-dog/josera-mini-senior-chicken-rice.jpg"
	},
	"/media/josera-dog/josera-light-vital.jpg": {
		"type": "image/jpeg",
		"etag": "\"15f4b-q4UFdhsql+Kwzq5SxHk/Xw7q3S8\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 89931,
		"path": "../public/media/josera-dog/josera-light-vital.jpg"
	},
	"/media/josera-dog/josera-minideluxe.jpg": {
		"type": "image/jpeg",
		"etag": "\"1687c-bOljXWsgeBr10Ffrj5fmn0JpPyg\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 92284,
		"path": "../public/media/josera-dog/josera-minideluxe.jpg"
	},
	"/media/josera-dog/josera-minijunior.jpg": {
		"type": "image/jpeg",
		"etag": "\"16d11-YCkxnJoIie+mLPWlmUGwx6ZZ0Ns\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 93457,
		"path": "../public/media/josera-dog/josera-minijunior.jpg"
	},
	"/media/josera-dog/josera-miniwell.jpg": {
		"type": "image/jpeg",
		"etag": "\"169ae-bxYLdRyXtx3tolYbLTL9Yxdv+A4\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 92590,
		"path": "../public/media/josera-dog/josera-miniwell.jpg"
	},
	"/media/josera-dog/josera-mother-puppy-salmon-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"195fc-ZSXXiDK9TUWAvy4QWU2/sxxobdU\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 103932,
		"path": "../public/media/josera-dog/josera-mother-puppy-salmon-rice.jpg"
	},
	"/media/josera-dog/josera-nature-energetic.jpg": {
		"type": "image/jpeg",
		"etag": "\"1898f-//wYbq3Npl3MgfzKgDexCZjGtnA\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 100751,
		"path": "../public/media/josera-dog/josera-nature-energetic.jpg"
	},
	"/media/josera-dog/josera-optiness.jpg": {
		"type": "image/jpeg",
		"etag": "\"17083-dOEElh8Lxk4PotApIKqboqsp1g0\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 94339,
		"path": "../public/media/josera-dog/josera-optiness.jpg"
	},
	"/media/josera-dog/josera-seniorplus.jpg": {
		"type": "image/jpeg",
		"etag": "\"18c93-3GTZlccYxoazEbbi7VIRg7eMIxI\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 101523,
		"path": "../public/media/josera-dog/josera-seniorplus.jpg"
	},
	"/media/josera-dog/josera-medi-maxi-duck-sweet-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c7ba-1DuLr3xsxgv7W6NN6SSeDI6n1oM\"",
		"mtime": "2026-12-14T14:09:47.794Z",
		"size": 116666,
		"path": "../public/media/josera-dog/josera-medi-maxi-duck-sweet-potato.jpg"
	},
	"/media/josera-dog/josera-medi-maxi-senior-duck-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e5f4-KSHndmWTEhYDrq0WeoiNynHJ4Js\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 124404,
		"path": "../public/media/josera-dog/josera-medi-maxi-senior-duck-potato.jpg"
	},
	"/media/josera-dog/josera-mini-senior.jpg": {
		"type": "image/jpeg",
		"etag": "\"15841-ZHBCokPUdCUaAed5kua5PzMLXwc\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 88129,
		"path": "../public/media/josera-dog/josera-mini-senior.jpg"
	},
	"/media/josera-dog/josera-sensiadult.jpg": {
		"type": "image/jpeg",
		"etag": "\"16300-I+qQbpsietUvOjRD3HBQ5qh3A1E\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 90880,
		"path": "../public/media/josera-dog/josera-sensiadult.jpg"
	},
	"/media/josera-dog/josera-sensijunior.jpg": {
		"type": "image/jpeg",
		"etag": "\"195a2-2hMVswgTlF8Bb1PxlD/dbfdPR60\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 103842,
		"path": "../public/media/josera-dog/josera-sensijunior.jpg"
	},
	"/media/josera-dog/josera-sensiplus.jpg": {
		"type": "image/jpeg",
		"etag": "\"1768f-BIGNlg9kMY2cUM9qXOz+zMLSfME\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 95887,
		"path": "../public/media/josera-dog/josera-sensiplus.jpg"
	},
	"/media/josera-dog/josera-vegetarian.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c1c2-K12tr+XDBVURkd7MQWv8BRR9AH0\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 115138,
		"path": "../public/media/josera-dog/josera-vegetarian.jpg"
	},
	"/media/josera-dog/josera-youngstar.jpg": {
		"type": "image/jpeg",
		"etag": "\"1806a-JVYGd1Wnc/F+GjF2cMFs4uJQYzc\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 98410,
		"path": "../public/media/josera-dog/josera-youngstar.jpg"
	},
	"/media/josera-dog/mini-duck-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"18769-hw/Ihw0GkHD/GYx5P49QvcNGhFo\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 100201,
		"path": "../public/media/josera-dog/mini-duck-potato.jpg"
	},
	"/media/josera-dog/mini-salmon-chicken.jpg": {
		"type": "image/jpeg",
		"etag": "\"17742-hZhnKEoOz2v/4M36mQmYaTJkusg\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 96066,
		"path": "../public/media/josera-dog/mini-salmon-chicken.jpg"
	},
	"/media/josera-dog/renal-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"145bb-y9I7ZyFgkZ2XlasfowZJjqTM9yE\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 83387,
		"path": "../public/media/josera-dog/renal-hund.jpg"
	},
	"/media/josera-dog/weight-diabetic-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"1429c-UxtnzjJoRQjUQ/zLDGpAzuQSgjE\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 82588,
		"path": "../public/media/josera-dog/weight-diabetic-hund.jpg"
	},
	"/media/josera-extra/gastro-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"136aa-n2bMEwdLyEL2dZXH6+852OphJw0\"",
		"mtime": "2026-12-14T14:09:47.746Z",
		"size": 79530,
		"path": "../public/media/josera-extra/gastro-cat-dry.jpg"
	},
	"/media/josera-extra/hypoallergenic-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"18eb5-WToD5Vvn3b0g0uJjYBuN0jj/5ks\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 102069,
		"path": "../public/media/josera-extra/hypoallergenic-cat-dry.jpg"
	},
	"/media/josera-extra/hypoallergenic-dog-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"14f96-BaelNMTZIk6k/kTgvudX2A+Xd08\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 85910,
		"path": "../public/media/josera-extra/hypoallergenic-dog-dry.jpg"
	},
	"/media/josera-extra/josidog-active.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b351-oB02un0La4zWc+AAlhUxE0ThNiU\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 111441,
		"path": "../public/media/josera-extra/josidog-active.jpg"
	},
	"/media/josera-extra/josidog-adult-sensitive.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c493-25s1+5+BqbZKbdoFIOt0RiIpNsI\"",
		"mtime": "2026-12-14T14:09:47.798Z",
		"size": 115859,
		"path": "../public/media/josera-extra/josidog-adult-sensitive.jpg"
	},
	"/media/josera-extra/josidog-agilo-sport.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b86d-vblbZCvHi3Jl/L4gFk9CKJZBeE0\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 112749,
		"path": "../public/media/josera-extra/josidog-agilo-sport.jpg"
	},
	"/media/josera-extra/josidog-economy.jpg": {
		"type": "image/jpeg",
		"etag": "\"18938-5l+VxXq5+ACCu1q+OsWv9Ss4eCw\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 100664,
		"path": "../public/media/josera-extra/josidog-economy.jpg"
	},
	"/media/josera-extra/josidog-family.jpg": {
		"type": "image/jpeg",
		"etag": "\"1746a-UVaN+bSRvqsN/ee5+ok6bzTPL1s\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 95338,
		"path": "../public/media/josera-extra/josidog-family.jpg"
	},
	"/media/josera-extra/josidog-junior-sensitive.jpg": {
		"type": "image/jpeg",
		"etag": "\"1af38-ri2DDbvp56/f7GthuBuY0CfL5m8\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 110392,
		"path": "../public/media/josera-extra/josidog-junior-sensitive.jpg"
	},
	"/media/josera-extra/josidog-junior.jpg": {
		"type": "image/jpeg",
		"etag": "\"17bb6-l+yNqZyk2scq5ajJBbrLg67Y4NI\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 97206,
		"path": "../public/media/josera-extra/josidog-junior.jpg"
	},
	"/media/josera-extra/josidog-lamb-basic.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a4fe-rTCmUJZOLmdHVYI5jkk7gilGbMQ\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 107774,
		"path": "../public/media/josera-extra/josidog-lamb-basic.jpg"
	},
	"/media/josera-extra/josidog-master-mix.jpg": {
		"type": "image/jpeg",
		"etag": "\"18ae0-hS9mi3YzVQ3vlWZRYFUcvPdf22g\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 101088,
		"path": "../public/media/josera-extra/josidog-master-mix.jpg"
	},
	"/media/josera-extra/josidog-mini.jpg": {
		"type": "image/jpeg",
		"etag": "\"1da7b-HZm6KigVppy3lXV1m7TmxaejD0U\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 121467,
		"path": "../public/media/josera-extra/josidog-mini.jpg"
	},
	"/media/josera-extra/josidog-regular.jpg": {
		"type": "image/jpeg",
		"etag": "\"1aa6a-32YF3ylJF/T+2vFMcU6WLjY8dIE\"",
		"mtime": "2026-12-14T14:09:47.802Z",
		"size": 109162,
		"path": "../public/media/josera-extra/josidog-regular.jpg"
	},
	"/media/josera-extra/josidog-senior-light.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a7d1-mDYfUsqyTr9oXgiEjrcFdFVO0RY\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 108497,
		"path": "../public/media/josera-extra/josidog-senior-light.jpg"
	},
	"/media/josera-extra/medimaxi-chicken-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e7c8-0MQFUk+h5afhcdJuwnkbV5WVNoE\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 124872,
		"path": "../public/media/josera-extra/medimaxi-chicken-rice.jpg"
	},
	"/media/josera-extra/medimaxi-chicken-sweet-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f05f-DAF9aYlQZ+AvR4suSnC7ze9SUnU\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 127071,
		"path": "../public/media/josera-extra/medimaxi-chicken-sweet-potato.jpg"
	},
	"/media/josera-extra/mini-chicken-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d7ae-aLfiLFR/i8naLdag0HNb9EGrvuE\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 120750,
		"path": "../public/media/josera-extra/mini-chicken-rice.jpg"
	},
	"/media/josera-extra/mini-senior-salmon.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a048-oIn587VWsLG78WVEj/3+nQxgE8Q\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 106568,
		"path": "../public/media/josera-extra/mini-senior-salmon.jpg"
	},
	"/media/josera-extra/renal-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"17e01-EWjHcQQWG42n1hNEz/HMsxk0LGs\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 97793,
		"path": "../public/media/josera-extra/renal-cat-dry.jpg"
	},
	"/media/josera-extra/senior-salmon-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"207ff-mC/ZantngsSXC+859gznvpT7odw\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 133119,
		"path": "../public/media/josera-extra/senior-salmon-rice.jpg"
	},
	"/media/josera-extra/urinary-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"17f72-yOfafAqmdOuVsQOarIEFhPFhogo\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 98162,
		"path": "../public/media/josera-extra/urinary-cat-dry.jpg"
	},
	"/media/josera-extra/weight-diabetic-cat-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"127eb-NyvxX4FnD0RxekrvYCTEWDJrXoE\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 75755,
		"path": "../public/media/josera-extra/weight-diabetic-cat-dry.jpg"
	},
	"/media/josera-extra/mini-junior-duck-salmon.jpg": {
		"type": "image/jpeg",
		"etag": "\"1cda6-dUkAQiADjpN+Cu+HEUSRXSMLAyQ\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 118182,
		"path": "../public/media/josera-extra/mini-junior-duck-salmon.jpg"
	},
	"/media/nulo/cat-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"87f4-PEJwwY6eUy/isViXgUPyXho4Zh4\"",
		"mtime": "2026-12-14T14:09:47.746Z",
		"size": 34804,
		"path": "../public/media/nulo/cat-adult.jpg"
	},
	"/media/nulo/cat-multi.jpg": {
		"type": "image/jpeg",
		"etag": "\"8937-z0XHUY1R1ZIpOnEu2Rk4ltAnSQQ\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 35127,
		"path": "../public/media/nulo/cat-multi.jpg"
	},
	"/media/nulo/cat-sterilized.jpg": {
		"type": "image/jpeg",
		"etag": "\"921e-B4g6ZaaAPwV/hxcDY/rJF4vnU/Y\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 37406,
		"path": "../public/media/nulo/cat-sterilized.jpg"
	},
	"/media/nulo/dog-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"801b-owaY4rj1+pP38XM8+35g3Y53zvg\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 32795,
		"path": "../public/media/nulo/dog-adult.jpg"
	},
	"/media/nulo/dog-guard.jpg": {
		"type": "image/jpeg",
		"etag": "\"921d-GZMo5Ku1rLo25p8nGni1m3kyf6k\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 37405,
		"path": "../public/media/nulo/dog-guard.jpg"
	},
	"/media/nulo/dog-sterilized.jpg": {
		"type": "image/jpeg",
		"etag": "\"8453-sjOKSwwDnPINux5rgSKQHrfLNJc\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 33875,
		"path": "../public/media/nulo/dog-sterilized.jpg"
	},
	"/media/nulo/kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"8ada-1WgFtRA8I2CSpL+hDvbpGmn6jk8\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 35546,
		"path": "../public/media/nulo/kitten.jpg"
	},
	"/media/nulo/puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"921d-NDa/S+sDcjs1zMD757CtF4wsRlA\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 37405,
		"path": "../public/media/nulo/puppy.jpg"
	},
	"/media/royal/cat-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1375f-Dt0ab35004Fua2Nu+3u8zYLi4j8\"",
		"mtime": "2026-12-14T14:09:47.746Z",
		"size": 79711,
		"path": "../public/media/royal/cat-adult.jpg"
	},
	"/media/royal/cat-ageing-11-2b-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"1437c-lx5KebiRTu+5va5OZorQfxYxItQ\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 82812,
		"path": "../public/media/royal/cat-ageing-11-2b-sterilised.jpg"
	},
	"/media/royal/cat-ageing-11-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"13eb3-befS3qmbS6Zu1yrb7dPFPLF/feE\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 81587,
		"path": "../public/media/royal/cat-ageing-11-2b.jpg"
	},
	"/media/royal/cat-ageing-15-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"14914-q5wbKfdkwRmWqRTzEBjMrRNtb+s\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 84244,
		"path": "../public/media/royal/cat-ageing-15-2b.jpg"
	},
	"/media/royal/cat-anallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"14b06-avCMpy5ERobp1OgmzP72jwnutA8\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 84742,
		"path": "../public/media/royal/cat-anallergenic.jpg"
	},
	"/media/royal/cat-appetite-control-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e14a-DvcjZU1Ky34Aur/sI4Li4g4XU8c\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 123210,
		"path": "../public/media/royal/cat-appetite-control-care.jpg"
	},
	"/media/royal/cat-bengal-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a691-BcHiVgh8lAOA0dYCyfnRGEAnbMU\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 108177,
		"path": "../public/media/royal/cat-bengal-adult.jpg"
	},
	"/media/royal/cat-british-shorthair-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"194ec-WoSYwMIY4+ElSUSXvVE/P1eph00\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 103660,
		"path": "../public/media/royal/cat-british-shorthair-adult.jpg"
	},
	"/media/royal/cat-british-shorthair-kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"18eb5-F4ikyqfurXX+ggMtjdhBYbFlu+w\"",
		"mtime": "2026-12-14T14:09:47.806Z",
		"size": 102069,
		"path": "../public/media/royal/cat-british-shorthair-kitten.jpg"
	},
	"/media/royal/cat-calm.jpg": {
		"type": "image/jpeg",
		"etag": "\"13720-ULxf90dYMBG4iVN3jjem35DO1/g\"",
		"mtime": "2026-12-14T14:09:47.810Z",
		"size": 79648,
		"path": "../public/media/royal/cat-calm.jpg"
	},
	"/media/royal/cat-cardiac.jpg": {
		"type": "image/jpeg",
		"etag": "\"1507d-2GzZokDavWEfdRLIWoGBJ59bhDg\"",
		"mtime": "2026-12-14T14:09:47.810Z",
		"size": 86141,
		"path": "../public/media/royal/cat-cardiac.jpg"
	},
	"/media/royal/cat-dental-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1bbbb-IorhTGx4IlggItHWQrs2JvCKTAo\"",
		"mtime": "2026-12-14T14:09:47.810Z",
		"size": 113595,
		"path": "../public/media/royal/cat-dental-care.jpg"
	},
	"/media/royal/cat-diabetic.jpg": {
		"type": "image/jpeg",
		"etag": "\"166cc-aAlQ/Buq+ZyK80I+uJQHB9J7dmc\"",
		"mtime": "2026-12-14T14:09:47.810Z",
		"size": 91852,
		"path": "../public/media/royal/cat-diabetic.jpg"
	},
	"/media/royal/cat-digestive-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c837-qngNmfRZk59xp9HMbFwjPhezMhw\"",
		"mtime": "2026-12-14T14:09:47.810Z",
		"size": 116791,
		"path": "../public/media/royal/cat-digestive-care.jpg"
	},
	"/media/royal/cat-cat-skin-26-coat-1323.jpg": {
		"type": "image/jpeg",
		"etag": "\"148fa-PJkIt5vdMK3hoBnsB2oRK1mWIus\"",
		"mtime": "2026-12-14T14:09:47.810Z",
		"size": 84218,
		"path": "../public/media/royal/cat-cat-skin-26-coat-1323.jpg"
	},
	"/media/royal/cat-dental.jpg": {
		"type": "image/jpeg",
		"etag": "\"14c43-c2CMydkPK0ZXoeNnQGYPEA6gyUg\"",
		"mtime": "2026-12-14T14:09:47.810Z",
		"size": 85059,
		"path": "../public/media/royal/cat-dental.jpg"
	},
	"/media/royal/cat-gastrointestinal-fibre-response.jpg": {
		"type": "image/jpeg",
		"etag": "\"14e01-6IvsQIZPCZKv/HvvwhmhL4j+oYU\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 85505,
		"path": "../public/media/royal/cat-gastrointestinal-fibre-response.jpg"
	},
	"/media/royal/cat-hair-26skin-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1771c-YFxzXFu7ixcVF1Azd4L4ixUiP/U\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 96028,
		"path": "../public/media/royal/cat-hair-26skin-care.jpg"
	},
	"/media/royal/cat-hairball-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1cc62-HRTO6oxuWvrK8id3Y6+i80qe/jc\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 117858,
		"path": "../public/media/royal/cat-hairball-care.jpg"
	},
	"/media/royal/cat-fussy.jpg": {
		"type": "image/jpeg",
		"etag": "\"18cbf-ncrUbA5Y0tRI7coJzWFxIG0d8vY\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 101567,
		"path": "../public/media/royal/cat-fussy.jpg"
	},
	"/media/royal/cat-hepatic.jpg": {
		"type": "image/jpeg",
		"etag": "\"147be-zaTyK65ejkPY2WeKZvWhko8O/X0\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 83902,
		"path": "../public/media/royal/cat-hepatic.jpg"
	},
	"/media/royal/cat-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"14ff3-5NW2uASMmUfIi3u7xea1G9c7vk4\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 86003,
		"path": "../public/media/royal/cat-hypoallergenic.jpg"
	},
	"/media/royal/cat-fit-32.jpg": {
		"type": "image/jpeg",
		"etag": "\"19228-aeeBBJjPpCLhQ6GptkHa4aexE54\"",
		"mtime": "2026-12-14T14:09:47.810Z",
		"size": 102952,
		"path": "../public/media/royal/cat-fit-32.jpg"
	},
	"/media/royal/cat-early-renal.jpg": {
		"type": "image/jpeg",
		"etag": "\"14b9b-rcYLHfKZKG/xgZ230fZPGA3jKO0\"",
		"mtime": "2026-12-14T14:09:47.810Z",
		"size": 84891,
		"path": "../public/media/royal/cat-early-renal.jpg"
	},
	"/media/royal/cat-indoor-27.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a630-hR4MKiBfv811c45AUg2JKn8Hq9E\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 108080,
		"path": "../public/media/royal/cat-indoor-27.jpg"
	},
	"/media/royal/cat-indoor-7-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a0bc-I1rp5qdGoD4+cHEfHmYzb7HGi5w\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 106684,
		"path": "../public/media/royal/cat-indoor-7-2b.jpg"
	},
	"/media/royal/cat-indoor-appetite-control.jpg": {
		"type": "image/jpeg",
		"etag": "\"1acf4-spDPgWMc0ODnha7wNVWF4sGh5rk\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 109812,
		"path": "../public/media/royal/cat-indoor-appetite-control.jpg"
	},
	"/media/royal/cat-indoor-long-hair.jpg": {
		"type": "image/jpeg",
		"etag": "\"16f1d-3u54q2nlWkGAWqvvYEYuEiSojI4\"",
		"mtime": "2026-12-14T14:09:47.814Z",
		"size": 93981,
		"path": "../public/media/royal/cat-indoor-long-hair.jpg"
	},
	"/media/royal/cat-kitten-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"19a01-Hpvf/5bPNuyAzb/4LTOamZBZ9kY\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 104961,
		"path": "../public/media/royal/cat-kitten-sterilised.jpg"
	},
	"/media/royal/cat-kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"185d1-oRUYkAIbAyIijr3JCDCtjXwaq4U\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 99793,
		"path": "../public/media/royal/cat-kitten.jpg"
	},
	"/media/royal/cat-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1281f-gUZgvNJ12f1OPohbqs/25wxFyaI\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 75807,
		"path": "../public/media/royal/cat-light-weight-care.jpg"
	},
	"/media/royal/cat-maine-coon-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ac36-o+DuutkLnoxm4svFDq8wNEy0FNg\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 109622,
		"path": "../public/media/royal/cat-maine-coon-adult.jpg"
	},
	"/media/royal/cat-maine-coon-kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"18f3a-Xu8MqFWanVk/o5Pv2bcpZyhxfZA\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 102202,
		"path": "../public/media/royal/cat-maine-coon-kitten.jpg"
	},
	"/media/royal/cat-mature-consult-balance.jpg": {
		"type": "image/jpeg",
		"etag": "\"14728-3xI34CKNDHVghm4RLCcmbdJWMS0\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 83752,
		"path": "../public/media/royal/cat-mature-consult-balance.jpg"
	},
	"/media/royal/cat-mature-consult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1470a-znqaVXh+B1Ef5kaaGgtHDCvYbdQ\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 83722,
		"path": "../public/media/royal/cat-mature-consult.jpg"
	},
	"/media/royal/cat-multifunction-therapeutic-diet-so-afr-feline.jpg": {
		"type": "image/jpeg",
		"etag": "\"11070-cMyoXdUbOnK/2XT0Vds+heDoXcs\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 69744,
		"path": "../public/media/royal/cat-multifunction-therapeutic-diet-so-afr-feline.jpg"
	},
	"/media/royal/cat-mother-26-babycat.jpg": {
		"type": "image/jpeg",
		"etag": "\"18cf6-9a07fQYxp2/uYH7b8vQguvPlzVk\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 101622,
		"path": "../public/media/royal/cat-mother-26-babycat.jpg"
	},
	"/media/royal/cat-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"148ee-Yq7ZObJeZtxlzOo5ENaq3WzSY08\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 84206,
		"path": "../public/media/royal/cat-mobility.jpg"
	},
	"/media/royal/cat-neutered-satiety-balance.jpg": {
		"type": "image/jpeg",
		"etag": "\"14c17-doOJ0uls/pKtPNboTaq1Hs/WspQ\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 85015,
		"path": "../public/media/royal/cat-neutered-satiety-balance.jpg"
	},
	"/media/royal/cat-norwegian-forest-cat-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"19a4e-uDru67Eb/tWSYlmZ88GXa/TQinw\"",
		"mtime": "2026-12-14T14:09:47.822Z",
		"size": 105038,
		"path": "../public/media/royal/cat-norwegian-forest-cat-adult.jpg"
	},
	"/media/royal/cat-outdoor-7-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"17c73-9jXSdXNtV+hN1PBdFFk4uaFUbtQ\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 97395,
		"path": "../public/media/royal/cat-outdoor-7-2b.jpg"
	},
	"/media/royal/cat-outdoor.jpg": {
		"type": "image/jpeg",
		"etag": "\"165c7-cjuldb4eEGMS4zcGkD59D06r4Kk\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 91591,
		"path": "../public/media/royal/cat-outdoor.jpg"
	},
	"/media/royal/cat-persian-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"194e9-PFM8jdtLJa8grw3NHZAxMERmasg\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 103657,
		"path": "../public/media/royal/cat-persian-adult.jpg"
	},
	"/media/royal/cat-persian-kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"18dfe-/4zHpwb5XkARwkNcHTJlLoIajWE\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 101886,
		"path": "../public/media/royal/cat-persian-kitten.jpg"
	},
	"/media/royal/cat-ragdoll-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"189e7-weTNQBYYcs1D/tqZxiKraPta64U\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 100839,
		"path": "../public/media/royal/cat-ragdoll-adult.jpg"
	},
	"/media/royal/cat-renal-2b-hyppoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"168a6-KnGf0tyHNwCDvRw7PFRRmuvwMw0\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 92326,
		"path": "../public/media/royal/cat-renal-2b-hyppoallergenic.jpg"
	},
	"/media/royal/cat-renal-2b-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"158d3-Wnxm0vWHuTEIwlxGyTMQX9hz1fU\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 88275,
		"path": "../public/media/royal/cat-renal-2b-mobility.jpg"
	},
	"/media/royal/cat-renal-select.jpg": {
		"type": "image/jpeg",
		"etag": "\"14b25-/nIfJdF8FV5AUn/yZQ0n3jOBUJE\"",
		"mtime": "2026-12-14T14:09:47.822Z",
		"size": 84773,
		"path": "../public/media/royal/cat-renal-select.jpg"
	},
	"/media/royal/cat-renal-special.jpg": {
		"type": "image/jpeg",
		"etag": "\"14ce5-DiSCi0CxBLsutHV7A+F0j/ULAbw\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 85221,
		"path": "../public/media/royal/cat-renal-special.jpg"
	},
	"/media/royal/cat-renal.jpg": {
		"type": "image/jpeg",
		"etag": "\"13f53-Kq9kTMAFMJQIHuiwsV+TvZNtKUQ\"",
		"mtime": "2026-12-14T14:09:47.818Z",
		"size": 81747,
		"path": "../public/media/royal/cat-renal.jpg"
	},
	"/media/royal/cat-satiety-2b-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"15791-DTW6a2WEmTua/49G0MYzvMQd6D4\"",
		"mtime": "2026-12-14T14:09:47.822Z",
		"size": 87953,
		"path": "../public/media/royal/cat-satiety-2b-mobility.jpg"
	},
	"/media/royal/cat-satiety-weight-management.jpg": {
		"type": "image/jpeg",
		"etag": "\"15218-hcDrR1Gog63hVR/0a0ccvqMZsF4\"",
		"mtime": "2026-12-14T14:09:47.822Z",
		"size": 86552,
		"path": "../public/media/royal/cat-satiety-weight-management.jpg"
	},
	"/media/royal/cat-sensible-33.jpg": {
		"type": "image/jpeg",
		"etag": "\"197e8-ZSwPEiAjPVjTNTsz9CHGQqqhyxs\"",
		"mtime": "2026-12-14T14:09:47.822Z",
		"size": 104424,
		"path": "../public/media/royal/cat-sensible-33.jpg"
	},
	"/media/royal/cat-sensitivity-control.jpg": {
		"type": "image/jpeg",
		"etag": "\"14fdc-jhV4XiJ+dDogJT+7H1rA90VpU48\"",
		"mtime": "2026-12-14T14:09:47.822Z",
		"size": 85980,
		"path": "../public/media/royal/cat-sensitivity-control.jpg"
	},
	"/media/royal/cat-siamese-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"190fc-CWtANzMPwZiEAkZkXYRK32rR/Ro\"",
		"mtime": "2026-12-14T14:09:47.822Z",
		"size": 102652,
		"path": "../public/media/royal/cat-siamese-adult.jpg"
	},
	"/media/royal/cat-skin-26-coat.jpg": {
		"type": "image/jpeg",
		"etag": "\"148fa-PJkIt5vdMK3hoBnsB2oRK1mWIus\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 84218,
		"path": "../public/media/royal/cat-skin-26-coat.jpg"
	},
	"/media/royal/cat-sphynx-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1834f-IN1TGYND2CYncp7/6ZC8qUtD7Zg\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 99151,
		"path": "../public/media/royal/cat-sphynx-adult.jpg"
	},
	"/media/royal/cat-sterilised-37.jpg": {
		"type": "image/jpeg",
		"etag": "\"17fc5-Ouyb+kd20E2hS72yuahWnD/a7bU\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 98245,
		"path": "../public/media/royal/cat-sterilised-37.jpg"
	},
	"/media/royal/cat-urinary-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1744e-Na3CwbEUov5HuYlerwkB295qMX0\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 95310,
		"path": "../public/media/royal/cat-urinary-care.jpg"
	},
	"/media/royal/cat-urinary-so-2b-bladder-comfort-2b-satiety.jpg": {
		"type": "image/jpeg",
		"etag": "\"170d4-wiHVzR7NJAa1/qqqg1C2gDTzvGk\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 94420,
		"path": "../public/media/royal/cat-urinary-so-2b-bladder-comfort-2b-satiety.jpg"
	},
	"/media/royal/cat-urinary-so-2b-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"11070-cMyoXdUbOnK/2XT0Vds+heDoXcs\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 69744,
		"path": "../public/media/royal/cat-urinary-so-2b-hypoallergenic.jpg"
	},
	"/media/royal/cat-urinary-so-2b-bladder-comfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"16ffa-7+eg6+MDtVJElRL2jDyaOvmgMZM\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 94202,
		"path": "../public/media/royal/cat-urinary-so-2b-bladder-comfort.jpg"
	},
	"/media/royal/cat-urinary-so-ageing-7-2b-2b-bladder-comfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"173b4-aaUAK9IPRNgqeUfvRt8lSant8Pk\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 95156,
		"path": "../public/media/royal/cat-urinary-so-ageing-7-2b-2b-bladder-comfort.jpg"
	},
	"/media/royal/cat-urinary-so-moderate-calorie.jpg": {
		"type": "image/jpeg",
		"etag": "\"16fc1-wn5Egm1bEhvDIPX+OM+jdkoJJWw\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 94145,
		"path": "../public/media/royal/cat-urinary-so-moderate-calorie.jpg"
	},
	"/media/royal/cat-urinary-so.jpg": {
		"type": "image/jpeg",
		"etag": "\"15e5d-RPip+E+1jybVX0+AOuQt5zhbTvc\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 89693,
		"path": "../public/media/royal/cat-urinary-so.jpg"
	},
	"/media/royal/dog-adult-large-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"14699-LS8oqghBdzYm+rf3F+4SyQtEK7k\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 83609,
		"path": "../public/media/royal/dog-adult-large-dog.jpg"
	},
	"/media/royal/dog-adult-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"12ec9-YANgXBxUrMCGaqy8yHWHXmudvFQ\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 77513,
		"path": "../public/media/royal/dog-adult-small-dog.jpg"
	},
	"/media/royal/dog-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"13fd4-X58slgke2rIectKoLM8ERc8S4gY\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 81876,
		"path": "../public/media/royal/dog-adult.jpg"
	},
	"/media/royal/dog-anallergenic-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"1439c-HA6fleAFNf6X4BaN0avkteiI25E\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 82844,
		"path": "../public/media/royal/dog-anallergenic-small-dog.jpg"
	},
	"/media/royal/dog-boxer-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ca2d-yARsJyaWPznc2YCdsHDw3D4Gaek\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 117293,
		"path": "../public/media/royal/dog-boxer-adult.jpg"
	},
	"/media/royal/dog-boxer-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c400-4MEE6bwAgX2DzDmNNcQb9CyhbP4\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 115712,
		"path": "../public/media/royal/dog-boxer-puppy.jpg"
	},
	"/media/royal/dog-anallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"14d60-jP3lw5iLuOs1TV2yTACCFfyvPSw\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 85344,
		"path": "../public/media/royal/dog-anallergenic.jpg"
	},
	"/media/royal/dog-beagle-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1bfb5-AXaQrnfK77aYlAnebExwlIGvZck\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 114613,
		"path": "../public/media/royal/dog-beagle-adult.jpg"
	},
	"/media/royal/dog-bichon-frise-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c7e6-ERV87M4gzzBGs4C6ZKmVhzwpkSI\"",
		"mtime": "2026-12-14T14:09:47.826Z",
		"size": 116710,
		"path": "../public/media/royal/dog-bichon-frise-adult.jpg"
	},
	"/media/royal/dog-bulldog-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c284-yKcmtbsfoTm3AFbp36ecsY/rQLo\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 115332,
		"path": "../public/media/royal/dog-bulldog-adult.jpg"
	},
	"/media/royal/dog-bulldog-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c737-3x5X4h5fom4KeqpZTgkEGbW87AU\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 116535,
		"path": "../public/media/royal/dog-bulldog-puppy.jpg"
	},
	"/media/royal/dog-calm.jpg": {
		"type": "image/jpeg",
		"etag": "\"130d2-BwCR7JIS5qCe+Jn5stCA25dZUdk\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 78034,
		"path": "../public/media/royal/dog-calm.jpg"
	},
	"/media/royal/dog-cavalier-king-charles-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ceff-CPzrsBHw+sWrPNeQv2znYSsz3b0\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 118527,
		"path": "../public/media/royal/dog-cavalier-king-charles-puppy.jpg"
	},
	"/media/royal/dog-cavalier-king-charles-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d7b6-aiz/3G3w8+lLRk8B108JT8YVH8g\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 120758,
		"path": "../public/media/royal/dog-cavalier-king-charles-adult.jpg"
	},
	"/media/royal/dog-cardiac.jpg": {
		"type": "image/jpeg",
		"etag": "\"1410f-gXYbRf/K+CW5MjK9oJOfeMepoFA\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 82191,
		"path": "../public/media/royal/dog-cardiac.jpg"
	},
	"/media/royal/dog-chihuahua-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c0d2-AFccZ7ZXyevIazfXCxfzYaceGYU\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 114898,
		"path": "../public/media/royal/dog-chihuahua-adult.jpg"
	},
	"/media/royal/dog-chihuahua-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ce5a-FPPLIOo+Q5ZtKINPGULlvZ3qJRs\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 118362,
		"path": "../public/media/royal/dog-chihuahua-puppy.jpg"
	},
	"/media/royal/dog-cocker-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1cd6e-dOPE61w6KMxd0IVRT36K4bEbTYc\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 118126,
		"path": "../public/media/royal/dog-cocker-adult.jpg"
	},
	"/media/royal/dog-cocker-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c0a5-pZKfOm+UtKECjnnQhF4Jh1cAURM\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 114853,
		"path": "../public/media/royal/dog-cocker-puppy.jpg"
	},
	"/media/royal/dog-dachshund-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1dbb5-yMFIRfmylXXxBYjtTV8EOLZUHdo\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 121781,
		"path": "../public/media/royal/dog-dachshund-adult.jpg"
	},
	"/media/royal/dog-dalmatian-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1dc0d-4MBWtE2wn5rk8XBmNED9bo4j/U4\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 121869,
		"path": "../public/media/royal/dog-dalmatian-adult.jpg"
	},
	"/media/royal/dog-dental-dog-dry.jpg": {
		"type": "image/jpeg",
		"etag": "\"15a77-ABm3amEwZmavUvoBwXzTCCdgk2I\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 88695,
		"path": "../public/media/royal/dog-dental-dog-dry.jpg"
	},
	"/media/royal/dog-dalmatian-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d01f-/WldFeqLciIXVbeKO9HmIp2PI5w\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 118815,
		"path": "../public/media/royal/dog-dalmatian-puppy.jpg"
	},
	"/media/royal/dog-dental-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"14356-J8ElYaLaNe/bUjVBy1gv34DJXqw\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 82774,
		"path": "../public/media/royal/dog-dental-small-dog.jpg"
	},
	"/media/royal/dog-dachshund-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d40e-/kgFCOE32Xo6COvAhu3BevqfDok\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 119822,
		"path": "../public/media/royal/dog-dachshund-puppy.jpg"
	},
	"/media/royal/dog-early-renal.jpg": {
		"type": "image/jpeg",
		"etag": "\"14037-tIVvEgNA20wEVhPKu1Jd61u2y3E\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 81975,
		"path": "../public/media/royal/dog-early-renal.jpg"
	},
	"/media/royal/dog-french-bulldog-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1cddd-+pWXhX0yqBfA+49noc1AFgWCinU\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 118237,
		"path": "../public/media/royal/dog-french-bulldog-adult.jpg"
	},
	"/media/royal/dog-french-bulldog-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c851-VeuBHQkAQ6Y4uiDLaSmJeypnzME\"",
		"mtime": "2026-12-14T14:09:47.830Z",
		"size": 116817,
		"path": "../public/media/royal/dog-french-bulldog-puppy.jpg"
	},
	"/media/royal/dog-gastrointestinal-low-fat-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"1517a-g3MTAsedgMzVUXZK9T79zX+cEi4\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 86394,
		"path": "../public/media/royal/dog-gastrointestinal-low-fat-small-dog.jpg"
	},
	"/media/royal/dog-gastrointestinal-low-fat.jpg": {
		"type": "image/jpeg",
		"etag": "\"15624-7Ymfhq1/BcB+TzeNBSxQ7pnjnK8\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 87588,
		"path": "../public/media/royal/dog-gastrointestinal-low-fat.jpg"
	},
	"/media/royal/dog-gastrointestinal-moderate-calorie.jpg": {
		"type": "image/jpeg",
		"etag": "\"156b5-LY/rupgF/F+UE50ouMtdONAtu6Y\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 87733,
		"path": "../public/media/royal/dog-gastrointestinal-moderate-calorie.jpg"
	},
	"/media/royal/dog-gastrointestinal-high-fibre.jpg": {
		"type": "image/jpeg",
		"etag": "\"15791-FUUzl/Bl6S+AQNCR+sP1an1fXdU\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 87953,
		"path": "../public/media/royal/dog-gastrointestinal-high-fibre.jpg"
	},
	"/media/royal/dog-gastrointestinal-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"157da-dbQsmXC771u/0vdkuv9Ceq7xwSA\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 88026,
		"path": "../public/media/royal/dog-gastrointestinal-puppy.jpg"
	},
	"/media/royal/dog-gastrointestinal.jpg": {
		"type": "image/jpeg",
		"etag": "\"15299-8kah4DIp4tELfnFDednk9qGjPEA\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 86681,
		"path": "../public/media/royal/dog-gastrointestinal.jpg"
	},
	"/media/royal/dog-german-shepherd-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d6fd-0iGfEV4/uqXM944F7ank/Fp2JA4\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 120573,
		"path": "../public/media/royal/dog-german-shepherd-puppy.jpg"
	},
	"/media/royal/dog-giant-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"12b5d-VGKRHJJJ+a0BvWUeh+fot0wRWro\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 76637,
		"path": "../public/media/royal/dog-giant-adult.jpg"
	},
	"/media/royal/dog-golden-retriever-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1dc04-xiHVbu9douBbRag7eXna3+cXPUo\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 121860,
		"path": "../public/media/royal/dog-golden-retriever-adult.jpg"
	},
	"/media/royal/dog-german-shepherd-5-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ec5b-M60O3urGagcq9kTKSEM5d9ZtLXQ\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 126043,
		"path": "../public/media/royal/dog-german-shepherd-5-2b.jpg"
	},
	"/media/royal/dog-golden-retriever-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c8a0-sjaiT9V+Tz63vOYngrfi9t0su54\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 116896,
		"path": "../public/media/royal/dog-golden-retriever-puppy.jpg"
	},
	"/media/royal/dog-great-dane-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c3f0-OGrSKAGsEuQ5iQsHnogeYq/+kdM\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 115696,
		"path": "../public/media/royal/dog-great-dane-adult.jpg"
	},
	"/media/royal/dog-hepatic.jpg": {
		"type": "image/jpeg",
		"etag": "\"13e94-lum9bAh53ruKTbKzBpQjAlqRvHo\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 81556,
		"path": "../public/media/royal/dog-hepatic.jpg"
	},
	"/media/royal/dog-hypoallergenic-2b-satiety-small-dogs.jpg": {
		"type": "image/jpeg",
		"etag": "\"15439-cOYiAvk/aXS+gRkRPAzS9X0DEqg\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 87097,
		"path": "../public/media/royal/dog-hypoallergenic-2b-satiety-small-dogs.jpg"
	},
	"/media/royal/dog-hypoallergenic-2b-satiety.jpg": {
		"type": "image/jpeg",
		"etag": "\"15cd9-dCf5mStk/Btug72U2Hc0T0+74Ig\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 89305,
		"path": "../public/media/royal/dog-hypoallergenic-2b-satiety.jpg"
	},
	"/media/royal/dog-hypoallergenic-moderate-calorie.jpg": {
		"type": "image/jpeg",
		"etag": "\"15aec-qu2qZIfaktIPUHU0judVG6HRlTc\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 88812,
		"path": "../public/media/royal/dog-hypoallergenic-moderate-calorie.jpg"
	},
	"/media/royal/dog-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"15018-tHr12RoXru+7HN+8qYqKPoaCY/I\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 86040,
		"path": "../public/media/royal/dog-hypoallergenic.jpg"
	},
	"/media/royal/dog-junior-giant.jpg": {
		"type": "image/jpeg",
		"etag": "\"20a61-NnHsVvfJPixutkJ3rb+V1aXnphw\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 133729,
		"path": "../public/media/royal/dog-junior-giant.jpg"
	},
	"/media/royal/dog-hypoallergenic-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"14a67-HOwyY4KJUj2S8t04iUXlc3LoKgw\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 84583,
		"path": "../public/media/royal/dog-hypoallergenic-small-dog.jpg"
	},
	"/media/royal/dog-hypoallergenic-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"11339-T4q2IPm1bBgD27gLQprQT99gumE\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 70457,
		"path": "../public/media/royal/dog-hypoallergenic-puppy.jpg"
	},
	"/media/royal/dog-labrador-retriever-5-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d596-910IxtxZt6p8wGUeDHQ9/WyHt8I\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 120214,
		"path": "../public/media/royal/dog-labrador-retriever-5-2b.jpg"
	},
	"/media/royal/dog-labrador-retriever-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c737-lWChxjeONEUGmHC69Pyhm4kKqrQ\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 116535,
		"path": "../public/media/royal/dog-labrador-retriever-adult.jpg"
	},
	"/media/royal/dog-labrador-retriever-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c1c2-n1XTTfU0XW8W+zJS53LZ29UFZYs\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 115138,
		"path": "../public/media/royal/dog-labrador-retriever-puppy.jpg"
	},
	"/media/royal/dog-labrador-retriever-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"1cb83-iYNrY3Z5gITEH0AFzl4UrIjlqB4\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 117635,
		"path": "../public/media/royal/dog-labrador-retriever-sterilised.jpg"
	},
	"/media/royal/dog-jack-russell-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c946-pyKXjeksyeC9uloZYHvu3oNHca8\"",
		"mtime": "2026-12-14T14:09:47.834Z",
		"size": 117062,
		"path": "../public/media/royal/dog-jack-russell-adult.jpg"
	},
	"/media/royal/dog-maltese-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c41a-BhEDPmhhwW5rEkfi0u2QEpv9NAo\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 115738,
		"path": "../public/media/royal/dog-maltese-adult.jpg"
	},
	"/media/royal/dog-marigold-variant.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e28b-JaMIwQdSpd6Yk5AbIgg8slYo3yw\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 123531,
		"path": "../public/media/royal/dog-marigold-variant.jpg"
	},
	"/media/royal/dog-mature-consult-large-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"156af-5UMjYpxBf995PkOrUYCZGBHtU2s\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 87727,
		"path": "../public/media/royal/dog-mature-consult-large-dog.jpg"
	},
	"/media/royal/dog-mature-consult-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"13fa1-AUc5hZGq8dufFodhF0BYTmnaDoE\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 81825,
		"path": "../public/media/royal/dog-mature-consult-small-dog.jpg"
	},
	"/media/royal/dog-mature-consult.jpg": {
		"type": "image/jpeg",
		"etag": "\"15197-gh3fHzzVdFCpVrMmQYs4d0S+v+o\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 86423,
		"path": "../public/media/royal/dog-mature-consult.jpg"
	},
	"/media/royal/dog-maxi-adult-5-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"1224e-i93rr9exH4aoCGausRCxHkmCKK4\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 74318,
		"path": "../public/media/royal/dog-maxi-adult-5-2b.jpg"
	},
	"/media/royal/dog-maxi-ageing-8-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"130d3-BHthhjK9HyGnZp4x4a6MmWdE2Vw\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 78035,
		"path": "../public/media/royal/dog-maxi-ageing-8-2b.jpg"
	},
	"/media/royal/dog-maxi-dermacomfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ae95-8eQ5MXyXASTZdkjyMhn75onmOkc\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 110229,
		"path": "../public/media/royal/dog-maxi-dermacomfort.jpg"
	},
	"/media/royal/dog-maxi-digestive-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b28f-pt0pyQAXKYfzORBtmSEGtRPbPEQ\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 111247,
		"path": "../public/media/royal/dog-maxi-digestive-care.jpg"
	},
	"/media/royal/dog-maxi-joint-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"179da-eom/L5YMH7DGveSqYH/s6VKj1VY\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 96730,
		"path": "../public/media/royal/dog-maxi-joint-care.jpg"
	},
	"/media/royal/dog-maxi-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c8f5-JDMIQHKY8pn2TdTZDhVK7plw13k\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 116981,
		"path": "../public/media/royal/dog-maxi-light-weight-care.jpg"
	},
	"/media/royal/dog-maxi-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"1af90-rJgpDDJ5A4HoZAMBROcnLGTLaaY\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 110480,
		"path": "../public/media/royal/dog-maxi-sterilised.jpg"
	},
	"/media/royal/dog-medium-adult-7-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"12c92-/pajVImYown8S7P49gbJoATV/cY\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 76946,
		"path": "../public/media/royal/dog-medium-adult-7-2b.jpg"
	},
	"/media/royal/dog-medium-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"14443-j/sNzX/PNCRAleVBJ/y13GI/q5E\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 83011,
		"path": "../public/media/royal/dog-medium-adult.jpg"
	},
	"/media/royal/dog-medium-ageing-10-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"140fa-wEQXo9OXO9CFJ4yvkMzs1oZaSWM\"",
		"mtime": "2026-12-14T14:09:47.838Z",
		"size": 82170,
		"path": "../public/media/royal/dog-medium-ageing-10-2b.jpg"
	},
	"/media/royal/dog-medium-dental-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b3a4-pW0hSmyrNXaq6jTmPbBRrOA1j6w\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 111524,
		"path": "../public/media/royal/dog-medium-dental-care.jpg"
	},
	"/media/royal/dog-medium-dermacomfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b7a4-EU1/KAxm5QNzu4nKYBEb55PHD78\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 112548,
		"path": "../public/media/royal/dog-medium-dermacomfort.jpg"
	},
	"/media/royal/dog-medium-digestive-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"19f3b-jqPQB/sQ+7VItZQcvUEUqxQBA/c\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 106299,
		"path": "../public/media/royal/dog-medium-digestive-care.jpg"
	},
	"/media/royal/dog-medium-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c8d8-ZsJJgCLN7EtrNDr7AJY4k+yxPis\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 116952,
		"path": "../public/media/royal/dog-medium-light-weight-care.jpg"
	},
	"/media/royal/dog-medium-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ae38-2B0jvYuqz6e0MFnpipKKBEMXmQc\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 110136,
		"path": "../public/media/royal/dog-medium-sterilised.jpg"
	},
	"/media/royal/dog-mini-adult-8-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"116c2-8cHlDTX5lTPBfyc0bM6vniLIPpE\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 71362,
		"path": "../public/media/royal/dog-mini-adult-8-2b.jpg"
	},
	"/media/royal/dog-mini-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"11abf-5QrDkx40F5cvt3o/XazYdU8+QqE\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 72383,
		"path": "../public/media/royal/dog-mini-adult.jpg"
	},
	"/media/royal/dog-mini-ageing-12-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"1250e-836L7dvC5qYKHAFlTueYiWYjvbg\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 75022,
		"path": "../public/media/royal/dog-mini-ageing-12-2b.jpg"
	},
	"/media/royal/dog-mini-dental-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b2a2-UQ3KwyHPMkFUAi9m2PNsGyzCFas\"",
		"mtime": "2026-12-14T14:09:47.842Z",
		"size": 111266,
		"path": "../public/media/royal/dog-mini-dental-care.jpg"
	},
	"/media/royal/dog-mini-digestive-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"195bb-KyfkGeyNaMSQLUBvrAB32xsbDyQ\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 103867,
		"path": "../public/media/royal/dog-mini-digestive-care.jpg"
	},
	"/media/royal/dog-mini-dermacomfort.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a552-zb0u+icGGBRz9DnKAIYR1Ih6rF8\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 107858,
		"path": "../public/media/royal/dog-mini-dermacomfort.jpg"
	},
	"/media/royal/dog-mini-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c3d7-On+nKzhynBYAF2WeU1sIHeuQARE\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 115671,
		"path": "../public/media/royal/dog-mini-light-weight-care.jpg"
	},
	"/media/royal/dog-mini-sterilised.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a8c7-Lt+viivE47Gu1eLyV4NrvNmDMnM\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 108743,
		"path": "../public/media/royal/dog-mini-sterilised.jpg"
	},
	"/media/royal/dog-mini-urinary-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ab6c-ZZGlMbWMQ1a518sdmsdiHDo1nEg\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 109420,
		"path": "../public/media/royal/dog-mini-urinary-care.jpg"
	},
	"/media/royal/dog-miniature-schnauzer-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1eb90-cv99UKI5yBNRTpvnJ8kLxZxTTb0\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 125840,
		"path": "../public/media/royal/dog-miniature-schnauzer-adult.jpg"
	},
	"/media/royal/dog-mobility-support.jpg": {
		"type": "image/jpeg",
		"etag": "\"150df-g5sxv2ZDMgBX6acL2tuFnJowtRo\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 86239,
		"path": "../public/media/royal/dog-mobility-support.jpg"
	},
	"/media/royal/dog-neutered-adult-large-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"1527f-JvHqWzSiOcEtnvuRr/VbWVpwxIc\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 86655,
		"path": "../public/media/royal/dog-neutered-adult-large-dog.jpg"
	},
	"/media/royal/dog-neutered-adult-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"136d9-0U6yjm9LucrGXoh4TrH6ScF9ItU\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 79577,
		"path": "../public/media/royal/dog-neutered-adult-small-dog.jpg"
	},
	"/media/royal/dog-neutered-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"14d44-rvv8Ti/gvodyYq8QmtirKyopG1k\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 85316,
		"path": "../public/media/royal/dog-neutered-adult.jpg"
	},
	"/media/royal/dog-neutered-junior-large-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"137dd-dbCx+aR0CinkVH8tEOUqHv6NKIA\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 79837,
		"path": "../public/media/royal/dog-neutered-junior-large-dog.jpg"
	},
	"/media/royal/dog-neutered-junior.jpg": {
		"type": "image/jpeg",
		"etag": "\"12ec7-K05Hlh/dMFBOvbYiZ7OVkohffo8\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 77511,
		"path": "../public/media/royal/dog-neutered-junior.jpg"
	},
	"/media/royal/dog-pomeranian-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1da10-Zcx/1sT0hLXDFn2oDKsaE3fVCTw\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 121360,
		"path": "../public/media/royal/dog-pomeranian-adult.jpg"
	},
	"/media/royal/dog-poodle-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d10a-fOqoftXACN1Krv+j6d+S+LyxXW0\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 119050,
		"path": "../public/media/royal/dog-poodle-adult.jpg"
	},
	"/media/royal/dog-pug-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c64c-BlAxIXOdvR8AdxXFLcfkM2pRCno\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 116300,
		"path": "../public/media/royal/dog-pug-adult.jpg"
	},
	"/media/royal/dog-puppy-giant.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f8ae-5xeAD6bvn8lEDfNTJFJWdsHAYNw\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 129198,
		"path": "../public/media/royal/dog-puppy-giant.jpg"
	},
	"/media/royal/dog-pug-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1bd79-Jhy2g6/jsgppb6rChUZ6NDrpBZ4\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 114041,
		"path": "../public/media/royal/dog-pug-puppy.jpg"
	},
	"/media/royal/dog-puppy-maxi.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ff11-qe0Le1uIRxYMwrJ3Czm2wputLAQ\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 130833,
		"path": "../public/media/royal/dog-puppy-maxi.jpg"
	},
	"/media/royal/dog-puppy-medium.jpg": {
		"type": "image/jpeg",
		"etag": "\"1fe70-j81UwXOXVcqwGLLZEoNr6lTBmPY\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 130672,
		"path": "../public/media/royal/dog-puppy-medium.jpg"
	},
	"/media/royal/dog-puppy-mini.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f8b4-FoxbYX0XZ+KtbMMx/T8NwgxUib8\"",
		"mtime": "2026-12-14T14:09:47.846Z",
		"size": 129204,
		"path": "../public/media/royal/dog-puppy-mini.jpg"
	},
	"/media/royal/dog-puppy-x-small.jpg": {
		"type": "image/jpeg",
		"etag": "\"1dfb0-TewwSTfbCJK4DBo2h/9DPprqQ0w\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 122800,
		"path": "../public/media/royal/dog-puppy-x-small.jpg"
	},
	"/media/royal/dog-renal-2b-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"16980-snIg+8NvoDJyZMVdgU3YWrJzXsw\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 92544,
		"path": "../public/media/royal/dog-renal-2b-hypoallergenic.jpg"
	},
	"/media/royal/dog-renal-2b-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"15831-BoO7k0ykhDCjAusGTC3qjPEXyZI\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 88113,
		"path": "../public/media/royal/dog-renal-2b-mobility.jpg"
	},
	"/media/royal/dog-renal-select.jpg": {
		"type": "image/jpeg",
		"etag": "\"143b2-W3apFlSWltcCdbBODC5qEnL8Q7I\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 82866,
		"path": "../public/media/royal/dog-renal-select.jpg"
	},
	"/media/royal/dog-renal-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"13969-wssCIQtDv6/ChBANSFESoZoWzyY\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 80233,
		"path": "../public/media/royal/dog-renal-small-dog.jpg"
	},
	"/media/royal/dog-renal-special.jpg": {
		"type": "image/jpeg",
		"etag": "\"144f8-i9LCV63p2qWoiITovA/XtPPGroA\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 83192,
		"path": "../public/media/royal/dog-renal-special.jpg"
	},
	"/media/royal/dog-renal.jpg": {
		"type": "image/jpeg",
		"etag": "\"1425d-cbrhbVO6AGm2ypuC4jsUePz8gTs\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 82525,
		"path": "../public/media/royal/dog-renal.jpg"
	},
	"/media/royal/dog-rottweiler-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ccfb-6Ng9L/tYNqifdlaNRX/vNG1eafw\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 118011,
		"path": "../public/media/royal/dog-rottweiler-adult.jpg"
	},
	"/media/royal/dog-rottweiler-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d1c2-fyIXteUuOE5QApqksJVhbFNH/Dg\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 119234,
		"path": "../public/media/royal/dog-rottweiler-puppy.jpg"
	},
	"/media/royal/dog-satiety-2b-mobility.jpg": {
		"type": "image/jpeg",
		"etag": "\"15711-coSRG56V/hOh9A9B5+dlIdxOhws\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 87825,
		"path": "../public/media/royal/dog-satiety-2b-mobility.jpg"
	},
	"/media/royal/dog-satiety-weight-management-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"14aaa-WGqNzWqA8dQhxQvznvBDoSFPhQA\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 84650,
		"path": "../public/media/royal/dog-satiety-weight-management-small-dog.jpg"
	},
	"/media/royal/dog-satiety-weight-management.jpg": {
		"type": "image/jpeg",
		"etag": "\"150a3-AuMXCFSTi54IU96/loutKenPsBQ\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 86179,
		"path": "../public/media/royal/dog-satiety-weight-management.jpg"
	},
	"/media/royal/dog-schnauzer-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1dd43-X8QBNn8fNEZE3c+MvAWc2KqmzIs\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 122179,
		"path": "../public/media/royal/dog-schnauzer-puppy.jpg"
	},
	"/media/royal/dog-sensitivity-control.jpg": {
		"type": "image/jpeg",
		"etag": "\"14abd-kRxAEpM3pvCBNq0Pt+fqLbUN4pY\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 84669,
		"path": "../public/media/royal/dog-sensitivity-control.jpg"
	},
	"/media/royal/dog-shih-tzu-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1cde7-lwL36pKtJjbVXDjdCm5gMVhJIwo\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 118247,
		"path": "../public/media/royal/dog-shih-tzu-adult.jpg"
	},
	"/media/royal/dog-shih-tzu-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d24b-M8Apaw26NYgDdi+3x+UehuI9sd8\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 119371,
		"path": "../public/media/royal/dog-shih-tzu-puppy.jpg"
	},
	"/media/royal/dog-skin-care-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"138e2-YmPYp6TLjJIZyGMeMkXeRfoB89w\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 80098,
		"path": "../public/media/royal/dog-skin-care-small-dog.jpg"
	},
	"/media/royal/dog-skin-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"fc88-B9DLje2243miistXgUbVfNMZJz4\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 64648,
		"path": "../public/media/royal/dog-skin-care.jpg"
	},
	"/media/royal/dog-standard.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e28b-JaMIwQdSpd6Yk5AbIgg8slYo3yw\"",
		"mtime": "2026-12-14T14:09:47.850Z",
		"size": 123531,
		"path": "../public/media/royal/dog-standard.jpg"
	},
	"/media/royal/dog-starter-mother-26-babydog-giant.jpg": {
		"type": "image/jpeg",
		"etag": "\"20edf-Nxk0o5y5FH7kKRTvxMlVE3HISOk\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 134879,
		"path": "../public/media/royal/dog-starter-mother-26-babydog-giant.jpg"
	},
	"/media/royal/dog-starter-mother-26-babydog-maxi.jpg": {
		"type": "image/jpeg",
		"etag": "\"228c3-7FzdurXSwMR8jIELcUgTkY9m+no\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 141507,
		"path": "../public/media/royal/dog-starter-mother-26-babydog-maxi.jpg"
	},
	"/media/royal/dog-starter-mother-26-babydog-medium.jpg": {
		"type": "image/jpeg",
		"etag": "\"21147-qVDOP6nAxvPAlaSadttd073I/iw\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 135495,
		"path": "../public/media/royal/dog-starter-mother-26-babydog-medium.jpg"
	},
	"/media/royal/dog-urinary-so-2b-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"16e54-8NJguh6ca+D5d52xFiD8bSNOi5Q\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 93780,
		"path": "../public/media/royal/dog-urinary-so-2b-hypoallergenic.jpg"
	},
	"/media/royal/dog-urinary-so-2b-satiety.jpg": {
		"type": "image/jpeg",
		"etag": "\"16560-jTWSGgYUmNZICVohBhKbFLGgQ0o\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 91488,
		"path": "../public/media/royal/dog-urinary-so-2b-satiety.jpg"
	},
	"/media/royal/dog-urinary-so-ageing-7-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"163e8-ZQpQtXehR9x1PDW0pxrKODXSkxw\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 91112,
		"path": "../public/media/royal/dog-urinary-so-ageing-7-2b.jpg"
	},
	"/media/royal/dog-starter-mother-26-babydog-mini.jpg": {
		"type": "image/jpeg",
		"etag": "\"20212-CJ7mKCj6eZt0TudQbmCK3PILmjQ\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 131602,
		"path": "../public/media/royal/dog-starter-mother-26-babydog-mini.jpg"
	},
	"/media/royal/dog-urinary-so-small-dog.jpg": {
		"type": "image/jpeg",
		"etag": "\"15415-Zltf/xvvM1tKkAXzaG7D4YSN32s\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 87061,
		"path": "../public/media/royal/dog-urinary-so-small-dog.jpg"
	},
	"/media/royal/dog-urinary-so-moderate-calorie.jpg": {
		"type": "image/jpeg",
		"etag": "\"1701c-1jB7tV0+I6yUsGriT4UqsMs/ORk\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 94236,
		"path": "../public/media/royal/dog-urinary-so-moderate-calorie.jpg"
	},
	"/media/royal/dog-urinary-so.jpg": {
		"type": "image/jpeg",
		"etag": "\"17914-qgtksqnPPLCpXzL4H6gc9LgqXDE\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 96532,
		"path": "../public/media/royal/dog-urinary-so.jpg"
	},
	"/media/royal/dog-urinary-uc.jpg": {
		"type": "image/jpeg",
		"etag": "\"15cc0-Akaj7N5wUIeDkcKLTl2HDm4giAY\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 89280,
		"path": "../public/media/royal/dog-urinary-uc.jpg"
	},
	"/media/royal/dog-x-small-adult-8-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"11a10-75H5GIdE9FGgRdjjEE2mF5fSDb0\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 72208,
		"path": "../public/media/royal/dog-x-small-adult-8-2b.jpg"
	},
	"/media/royal/dog-x-small-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1149b-/lE+XNb08a5e3FFF8vdxaz+KAVY\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 70811,
		"path": "../public/media/royal/dog-x-small-adult.jpg"
	},
	"/media/royal/dog-west-highland-white-terrier-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c947-gNtQiJeuuCtr21g5bdyM+cfqkL8\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 117063,
		"path": "../public/media/royal/dog-west-highland-white-terrier-adult.jpg"
	},
	"/media/royal/dog-yorkshire-terrier-8-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"1de83-trb92uTqLz4pD/+KDxmkRo4LmY4\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 122499,
		"path": "../public/media/royal/dog-yorkshire-terrier-8-2b.jpg"
	},
	"/media/royal/dog-yorkshire-terrier-adult.jpg": {
		"type": "image/jpeg",
		"etag": "\"1cfce-Csb2KIKWMOg9W8+kXDh24GDMGLo\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 118734,
		"path": "../public/media/royal/dog-yorkshire-terrier-adult.jpg"
	},
	"/site/brand/logo-en.png": {
		"type": "image/png",
		"etag": "\"7435-0Fa9qT21WVzekUU/x0TVTdHO8kA\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 29749,
		"path": "../public/site/brand/logo-en.png"
	},
	"/site/fonts/vazirmatn-arabic-400.woff2": {
		"type": "font/woff2",
		"etag": "\"5260-dwPyiBtwp8oSHsHihboxM/3GnpQ\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 21088,
		"path": "../public/site/fonts/vazirmatn-arabic-400.woff2"
	},
	"/site/fonts/vazirmatn-arabic-700.woff2": {
		"type": "font/woff2",
		"etag": "\"54e0-Xdn3XJ0p83u/1ib4DhO4ofpbJtM\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 21728,
		"path": "../public/site/fonts/vazirmatn-arabic-700.woff2"
	},
	"/media/royal/dog-x-small-ageing-12-2b.jpg": {
		"type": "image/jpeg",
		"etag": "\"12079-0gOFC8RdNV4rPNr2urb6phKoBlk\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 73849,
		"path": "../public/media/royal/dog-x-small-ageing-12-2b.jpg"
	},
	"/media/royal/dog-x-small-light-weight-care.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ba75-9ekH3qPTipe8x9k5EKQCntD93to\"",
		"mtime": "2026-12-14T14:09:47.854Z",
		"size": 113269,
		"path": "../public/media/royal/dog-x-small-light-weight-care.jpg"
	},
	"/site/shop/hero-dog.png": {
		"type": "image/png",
		"etag": "\"23671-wJ4aKzJlgZLdlbOA64SqgCfMr1g\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 145009,
		"path": "../public/site/shop/hero-dog.png"
	},
	"/site/shop/hero-plate.jpg": {
		"type": "image/jpeg",
		"etag": "\"54db-+eFeU0uo0s1/NgVkwuCTMxCsL+s\"",
		"mtime": "2026-12-14T14:09:47.738Z",
		"size": 21723,
		"path": "../public/site/shop/hero-plate.jpg"
	},
	"/media/josera/catelux.jpg": {
		"type": "image/jpeg",
		"etag": "\"50696-8E2m6oUh/HP90cWCfN6ZqBq9FxQ\"",
		"mtime": "2026-12-14T14:09:47.742Z",
		"size": 329366,
		"path": "../public/media/josera/catelux.jpg"
	},
	"/media/royal/dog-yorkshire-terrier-puppy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d020-zAF7v+qplkRrO5Xxgp6svDL6EB0\"",
		"mtime": "2026-12-14T14:09:47.858Z",
		"size": 118816,
		"path": "../public/media/royal/dog-yorkshire-terrier-puppy.jpg"
	},
	"/site/shop/hero-cat.png": {
		"type": "image/png",
		"etag": "\"1d811-rDjIhkD/So2sGAlZ2S4cpqfNfmc\"",
		"mtime": "2026-12-14T14:09:47.734Z",
		"size": 120849,
		"path": "../public/site/shop/hero-cat.png"
	},
	"/media/josera/culinesse.jpg": {
		"type": "image/jpeg",
		"etag": "\"4d675-NueJlLSctts0rG5k4h/wrmnfCgU\"",
		"mtime": "2026-12-14T14:09:47.858Z",
		"size": 317045,
		"path": "../public/media/josera/culinesse.jpg"
	},
	"/media/josera/dailycat.jpg": {
		"type": "image/jpeg",
		"etag": "\"4d76c-jkP1rFM5Ju+3+tLqgc9+TOpY6S8\"",
		"mtime": "2026-12-14T14:09:47.750Z",
		"size": 317292,
		"path": "../public/media/josera/dailycat.jpg"
	},
	"/media/josera/indoor.jpg": {
		"type": "image/jpeg",
		"etag": "\"5b935-y2nW0QvVnEb2Fv/3En7kIwRXyVE\"",
		"mtime": "2026-12-14T14:09:47.750Z",
		"size": 375093,
		"path": "../public/media/josera/indoor.jpg"
	},
	"/media/josera/kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"392b9-hyJeKC0OGO61czFM6knI6UUGvPU\"",
		"mtime": "2026-12-14T14:09:47.754Z",
		"size": 234169,
		"path": "../public/media/josera/kitten.jpg"
	},
	"/media/josera/largecat.jpg": {
		"type": "image/jpeg",
		"etag": "\"447ed-Xu2yue6xjRLMlFl2fd2YaxS5bos\"",
		"mtime": "2026-12-14T14:09:47.766Z",
		"size": 280557,
		"path": "../public/media/josera/largecat.jpg"
	},
	"/media/josera/leger.jpg": {
		"type": "image/jpeg",
		"etag": "\"4daf3-EJ4pySWeu6APs1DOiKW/l6yLbfI\"",
		"mtime": "2026-12-14T14:09:47.766Z",
		"size": 318195,
		"path": "../public/media/josera/leger.jpg"
	},
	"/media/josera/marinesse.jpg": {
		"type": "image/jpeg",
		"etag": "\"4fbf3-Fbf7v5NCiMUbxGpMG63mNqXjdxw\"",
		"mtime": "2026-12-14T14:09:47.782Z",
		"size": 326643,
		"path": "../public/media/josera/marinesse.jpg"
	},
	"/media/josera/kitten-grainfree.jpg": {
		"type": "image/jpeg",
		"etag": "\"40c37-L4CVy9c5DJZJ60Et77Fme/79DQ4\"",
		"mtime": "2026-12-14T14:09:47.754Z",
		"size": 265271,
		"path": "../public/media/josera/kitten-grainfree.jpg"
	},
	"/media/josera/senior.jpg": {
		"type": "image/jpeg",
		"etag": "\"3a492-NZ6H11sX5vitqCIif8tBoLU1F2Q\"",
		"mtime": "2026-12-14T14:09:47.782Z",
		"size": 238738,
		"path": "../public/media/josera/senior.jpg"
	},
	"/__grok/install/assets/homescreen/glass-puzzle.svg": {
		"type": "image/svg+xml",
		"etag": "\"713-AP2wG8KChAGjse1Fn+f/+vDN+sQ\"",
		"mtime": "2026-12-14T14:09:47.746Z",
		"size": 1811,
		"path": "../public/__grok/install/assets/homescreen/glass-puzzle.svg"
	},
	"/__grok/install/assets/homescreen/glass-share.svg": {
		"type": "image/svg+xml",
		"etag": "\"954-jb3ATcKjqgMOYrA/4w1v21j0Jvg\"",
		"mtime": "2026-12-14T14:09:47.858Z",
		"size": 2388,
		"path": "../public/__grok/install/assets/homescreen/glass-share.svg"
	},
	"/__grok/install/assets/homescreen/logo-grok.svg": {
		"type": "image/svg+xml",
		"etag": "\"423-5mXO+yh9KW40jM3to5JlWPhxNK8\"",
		"mtime": "2026-12-14T14:09:47.858Z",
		"size": 1059,
		"path": "../public/__grok/install/assets/homescreen/logo-grok.svg"
	},
	"/__grok/install/assets/homescreen/ob-ipad.png": {
		"type": "image/png",
		"etag": "\"18dd3-wlRwrpmBImStuiu+4poVz7ANin4\"",
		"mtime": "2026-12-14T14:09:47.858Z",
		"size": 101843,
		"path": "../public/__grok/install/assets/homescreen/ob-ipad.png"
	},
	"/media/josera/naturecat.jpg": {
		"type": "image/jpeg",
		"etag": "\"49f5e-vR622FoztmbM7nSCj6p9YohZVQ4\"",
		"mtime": "2026-12-14T14:09:47.770Z",
		"size": 302942,
		"path": "../public/media/josera/naturecat.jpg"
	},
	"/media/josera/sensicat.jpg": {
		"type": "image/jpeg",
		"etag": "\"4802b-7VRmr3fSfPkJHbl89ok3d90DiDE\"",
		"mtime": "2026-12-14T14:09:47.782Z",
		"size": 294955,
		"path": "../public/media/josera/sensicat.jpg"
	},
	"/media/josera/senior-grainfree.jpg": {
		"type": "image/jpeg",
		"etag": "\"3ecf0-8DFRe6JYupvzPYmTXYb0jjjpN7A\"",
		"mtime": "2026-12-14T14:09:47.774Z",
		"size": 257264,
		"path": "../public/media/josera/senior-grainfree.jpg"
	},
	"/__grok/install/assets/homescreen/ob-phone.png": {
		"type": "image/png",
		"etag": "\"194bc-oZradWHIHO68q2glHU0Gk5ttpWA\"",
		"mtime": "2026-12-14T14:09:47.858Z",
		"size": 103612,
		"path": "../public/__grok/install/assets/homescreen/ob-phone.png"
	},
	"/__grok/install/assets/homescreen/plus.svg": {
		"type": "image/svg+xml",
		"etag": "\"961-sSBPunx/13vbMNAlPxb7UeO3l3A\"",
		"mtime": "2026-12-14T14:09:47.862Z",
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
