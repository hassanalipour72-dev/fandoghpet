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
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 1446,
		"path": "../public/apple-touch-icon.png"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"639-CD+dG+HSIkfLB0aXw93vLWkQUQ0\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 1593,
		"path": "../public/favicon.png"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"196-hHJm7L1cfFg2t/EAeauU44j5kGs\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 406,
		"path": "../public/favicon.svg"
	},
	"/og.jpg": {
		"type": "image/jpeg",
		"etag": "\"b5ae-YjnYYigWBbkUMjRdt11Gq4vW2eo\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 46510,
		"path": "../public/og.jpg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"d3-lurnYA8DagojA+Af0ljhPDBoYmY\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 211,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"192-4NB45dBEmGmYfhOMlXNQTiPFEJM\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 402,
		"path": "../public/sitemap.xml"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bd-Pa1kOMWyLyp6um9n4vbxRUrsrI4\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 1469,
		"path": "../public/sw.js"
	},
	"/__grok/icon-180.png": {
		"type": "image/png",
		"etag": "\"5a6-7ZvydS4eyHLW4OBi2mas9vwblVk\"",
		"mtime": "2026-12-13T12:42:53.687Z",
		"size": 1446,
		"path": "../public/__grok/icon-180.png"
	},
	"/assets/admin-s7WOASYC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6838-SSIq0OXfLFCXt4NJJoTgxnKz2qY\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 26680,
		"path": "../public/assets/admin-s7WOASYC.js"
	},
	"/assets/api-BIPnqIZ3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cf-TWepdoo83Tbm0uWs+VwqxJ1U7UU\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 463,
		"path": "../public/assets/api-BIPnqIZ3.js"
	},
	"/assets/cart-uYdzz-tS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e62-1OumtZLrWjKOMsmrhsjLjPwHu2U\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 3682,
		"path": "../public/assets/cart-uYdzz-tS.js"
	},
	"/assets/checkout-D3GT6Wza.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bce-Bkz/Ct2h36HdGArI8jnMsvDRjRg\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 7118,
		"path": "../public/assets/checkout-D3GT6Wza.js"
	},
	"/assets/club-DhBfR86g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ecd-BEnkZkcRi1M2F5pvWegDDT7olM4\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 3789,
		"path": "../public/assets/club-DhBfR86g.js"
	},
	"/assets/index-BPmvtGia.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"652bd-23WxXd7vslzL6jkjGXgnzswgqAo\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 414397,
		"path": "../public/assets/index-BPmvtGia.js"
	},
	"/assets/media-DYB6pwOy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b-1L4m3jr/u/it/nHfYTQYvodeF7Y\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 779,
		"path": "../public/assets/media-DYB6pwOy.js"
	},
	"/assets/orders-DA40gaBI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"971-uf4218Xoo3vRFGolzfgzIDJ7eSM\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 2417,
		"path": "../public/assets/orders-DA40gaBI.js"
	},
	"/assets/preload-helper-CPQE-kfM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17ec-w7mYGJRLDq4jzltgeLU2zhl94uk\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 6124,
		"path": "../public/assets/preload-helper-CPQE-kfM.js"
	},
	"/assets/product-card-BVnM2A3-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8fe-6KblNP70w7gi7EesF1k2HURj+k8\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 2302,
		"path": "../public/assets/product-card-BVnM2A3-.js"
	},
	"/assets/product._id-LVQ4-wrB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169e-wvGdDzr4iLBDq+WCoTcGJFQBlM8\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 5790,
		"path": "../public/assets/product._id-LVQ4-wrB.js"
	},
	"/assets/profile-Clvqj7mQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b65-NPZmNuZ4JKmHf45uSPZLhiDbYMY\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 11109,
		"path": "../public/assets/profile-Clvqj7mQ.js"
	},
	"/assets/register-v_FKqvEV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1054-Z1PRPY9G+edZGuD50Hf44YEqjLE\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 4180,
		"path": "../public/assets/register-v_FKqvEV.js"
	},
	"/assets/routes-K_gy5HEy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"545-o3tZ4CqQzQCXPt5e2DW32ieoIc4\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 1349,
		"path": "../public/assets/routes-K_gy5HEy.js"
	},
	"/assets/shamsi-Bbu4yFwL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"468-qR0CfR2ib0pjY4f7mh9jz6ufGiw\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 1128,
		"path": "../public/assets/shamsi-Bbu4yFwL.js"
	},
	"/assets/shell-DAr0zKxe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ad1-PH/c/EvkhnehWAcNqIful7glha8\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 10961,
		"path": "../public/assets/shell-DAr0zKxe.js"
	},
	"/assets/shop-CjsiNgzg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c0-aLldNgSdHIT/5TdDzVX4VtIOLCw\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 2240,
		"path": "../public/assets/shop-CjsiNgzg.js"
	},
	"/assets/signup-DlK_1Rkh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e73-iF1UZ7C0oPBNeOVUVd7/E0eXKhk\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 3699,
		"path": "../public/assets/signup-DlK_1Rkh.js"
	},
	"/assets/store-BHol-rsj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21243-J64XRke5SdFKAKnRfe6tDTMrAPc\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 135747,
		"path": "../public/assets/store-BHol-rsj.js"
	},
	"/assets/styles-CizuOy4O.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"92b9-EdKeLU73tjiY1kbQMEcsbFUZ22E\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 37561,
		"path": "../public/assets/styles-CizuOy4O.css"
	},
	"/assets/useNavigate-nKUAHPBk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb-arKGGbC0Kx4ewXck9WnHjNiOM6I\"",
		"mtime": "2026-12-13T12:42:52.615Z",
		"size": 187,
		"path": "../public/assets/useNavigate-nKUAHPBk.js"
	},
	"/brand/logo-en.png": {
		"type": "image/png",
		"etag": "\"7435-0Fa9qT21WVzekUU/x0TVTdHO8kA\"",
		"mtime": "2026-12-13T12:42:53.687Z",
		"size": 29749,
		"path": "../public/brand/logo-en.png"
	},
	"/brand/logo-fa.png": {
		"type": "image/png",
		"etag": "\"58de-1FTV4iVT/w56fZj/T5lrmz5i0iU\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 22750,
		"path": "../public/brand/logo-fa.png"
	},
	"/fonts/lalezar-arabic-400.woff2": {
		"type": "font/woff2",
		"etag": "\"cba0-wRW7Quw0l54saiHJ7JNk3pH83VE\"",
		"mtime": "2026-12-13T12:42:53.687Z",
		"size": 52128,
		"path": "../public/fonts/lalezar-arabic-400.woff2"
	},
	"/fonts/vazirmatn-arabic-400.woff2": {
		"type": "font/woff2",
		"etag": "\"5260-dwPyiBtwp8oSHsHihboxM/3GnpQ\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 21088,
		"path": "../public/fonts/vazirmatn-arabic-400.woff2"
	},
	"/fonts/vazirmatn-arabic-600.woff2": {
		"type": "font/woff2",
		"etag": "\"5520-E7ufLvap6zf548aNY9Y5sCakJTY\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 21792,
		"path": "../public/fonts/vazirmatn-arabic-600.woff2"
	},
	"/fonts/vazirmatn-arabic-700.woff2": {
		"type": "font/woff2",
		"etag": "\"54e0-Xdn3XJ0p83u/1ib4DhO4ofpbJtM\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 21728,
		"path": "../public/fonts/vazirmatn-arabic-700.woff2"
	},
	"/fonts/vazirmatn-latin-400.woff2": {
		"type": "font/woff2",
		"etag": "\"3ec4-diQosiyuwWgTcsPocEtwxA2TH4g\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 16068,
		"path": "../public/fonts/vazirmatn-latin-400.woff2"
	},
	"/shop/c-cans.jpg": {
		"type": "image/jpeg",
		"etag": "\"6c9c-dDi6UBthag7IuqngwYOSjBxMZ2c\"",
		"mtime": "2026-12-13T12:42:53.687Z",
		"size": 27804,
		"path": "../public/shop/c-cans.jpg"
	},
	"/shop/c-cave.jpg": {
		"type": "image/jpeg",
		"etag": "\"9c10-ZBAUocu8clm3IiBJLXuzSfJhllw\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 39952,
		"path": "../public/shop/c-cave.jpg"
	},
	"/shop/c-collar.jpg": {
		"type": "image/jpeg",
		"etag": "\"5361-Rtmy6sFJVMhjIsA+mMq+RbM/UbQ\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 21345,
		"path": "../public/shop/c-collar.jpg"
	},
	"/shop/c-feather.jpg": {
		"type": "image/jpeg",
		"etag": "\"7c84-zCC88Wt6Zw0GfAyBTFIjp79r6so\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 31876,
		"path": "../public/shop/c-feather.jpg"
	},
	"/shop/c-fountain.jpg": {
		"type": "image/jpeg",
		"etag": "\"6302-3DzAFTFKf6TkG5eBSd18WU7i6DY\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 25346,
		"path": "../public/shop/c-fountain.jpg"
	},
	"/shop/c-kibble.jpg": {
		"type": "image/jpeg",
		"etag": "\"831a-uGbrDuuS3J8BX4W7R5aaTTblIew\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 33562,
		"path": "../public/shop/c-kibble.jpg"
	},
	"/shop/c-litter.jpg": {
		"type": "image/jpeg",
		"etag": "\"50a5-YXFhkdJYDYf/IgI0J3pwm/4ZE4o\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 20645,
		"path": "../public/shop/c-litter.jpg"
	},
	"/shop/c-pouch.jpg": {
		"type": "image/jpeg",
		"etag": "\"6b61-Az4jiaX05hSvZ57Eo6+MvS0atHE\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 27489,
		"path": "../public/shop/c-pouch.jpg"
	},
	"/shop/c-scratch.jpg": {
		"type": "image/jpeg",
		"etag": "\"6163-7vwmXfIW9h3IdqTJhgA1cwq0lls\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 24931,
		"path": "../public/shop/c-scratch.jpg"
	},
	"/shop/c-shampoo.jpg": {
		"type": "image/jpeg",
		"etag": "\"51c2-0ASuuA1GxBF5PmlnxXWtOPiObeA\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 20930,
		"path": "../public/shop/c-shampoo.jpg"
	},
	"/shop/c-vita.jpg": {
		"type": "image/jpeg",
		"etag": "\"540b-J4JyQp1dKnDSOwbnwqmV+eksdJU\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 21515,
		"path": "../public/shop/c-vita.jpg"
	},
	"/shop/d-bed.jpg": {
		"type": "image/jpeg",
		"etag": "\"5031-LDSQB1pTdFMgBoCDca/plo1kWeo\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 20529,
		"path": "../public/shop/d-bed.jpg"
	},
	"/shop/d-bowls.jpg": {
		"type": "image/jpeg",
		"etag": "\"85f3-UFUsh9F33wnShLJnvBZV0RNjYdM\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 34291,
		"path": "../public/shop/d-bowls.jpg"
	},
	"/shop/d-joint.jpg": {
		"type": "image/jpeg",
		"etag": "\"5b96-tmsBWDfTpYxRw+T5V1YnfBVqT8Y\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 23446,
		"path": "../public/shop/d-joint.jpg"
	},
	"/shop/d-kibble.jpg": {
		"type": "image/jpeg",
		"etag": "\"593c-Wa/nmfAHG8PJ0Ru6lJJ26nA84UI\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 22844,
		"path": "../public/shop/d-kibble.jpg"
	},
	"/shop/d-leash.jpg": {
		"type": "image/jpeg",
		"etag": "\"a5d8-ev2rmwbtk9H5si60+MyZ2leX42g\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 42456,
		"path": "../public/shop/d-leash.jpg"
	},
	"/shop/d-rope.jpg": {
		"type": "image/jpeg",
		"etag": "\"72bb-2hjLQ3CUkwtW1dkHV0nUFN0ll9c\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 29371,
		"path": "../public/shop/d-rope.jpg"
	},
	"/shop/d-shampoo.jpg": {
		"type": "image/jpeg",
		"etag": "\"5ebe-orL7062sVVAo8EaRNT4X7xw5Sh8\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 24254,
		"path": "../public/shop/d-shampoo.jpg"
	},
	"/shop/d-treat.jpg": {
		"type": "image/jpeg",
		"etag": "\"61da-2TLsEF4+noED2irw5FlFv59e5zM\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 25050,
		"path": "../public/shop/d-treat.jpg"
	},
	"/shop/hero-cat.png": {
		"type": "image/png",
		"etag": "\"1d811-rDjIhkD/So2sGAlZ2S4cpqfNfmc\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 120849,
		"path": "../public/shop/hero-cat.png"
	},
	"/shop/hero-dog.png": {
		"type": "image/png",
		"etag": "\"23671-wJ4aKzJlgZLdlbOA64SqgCfMr1g\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 145009,
		"path": "../public/shop/hero-dog.png"
	},
	"/shop/hero-plate.jpg": {
		"type": "image/jpeg",
		"etag": "\"54db-+eFeU0uo0s1/NgVkwuCTMxCsL+s\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 21723,
		"path": "../public/shop/hero-plate.jpg"
	},
	"/shop/hero.jpg": {
		"type": "image/jpeg",
		"etag": "\"7334-7BL8W/GR8JlJBO/XqbjCQ5DK+aE\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 29492,
		"path": "../public/shop/hero.jpg"
	},
	"/site/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"67a-Fa57pvE9IDV9K0HZt+RuPq7DAOk\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 1658,
		"path": "../public/site/index.html"
	},
	"/site/shop.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"558-WmXvSSxkb1II8yROPTdHAYL8+7Q\"",
		"mtime": "2026-12-13T12:42:53.687Z",
		"size": 1368,
		"path": "../public/site/shop.html"
	},
	"/site/site.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"a07-Hsqf1yKb0wyM1lMGXDJq+0mqCk4\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 2567,
		"path": "../public/site/site.css"
	},
	"/__grok/install/styles.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a3d-VUsWOMAheo1/P30EqU5qaIkyvIQ\"",
		"mtime": "2026-12-13T12:42:53.687Z",
		"size": 6717,
		"path": "../public/__grok/install/styles.css"
	},
	"/media/josera/catelux.jpg": {
		"type": "image/jpeg",
		"etag": "\"50696-8E2m6oUh/HP90cWCfN6ZqBq9FxQ\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 329366,
		"path": "../public/media/josera/catelux.jpg"
	},
	"/media/josera/dailycat.jpg": {
		"type": "image/jpeg",
		"etag": "\"4d76c-jkP1rFM5Ju+3+tLqgc9+TOpY6S8\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 317292,
		"path": "../public/media/josera/dailycat.jpg"
	},
	"/media/josera/culinesse.jpg": {
		"type": "image/jpeg",
		"etag": "\"4d675-NueJlLSctts0rG5k4h/wrmnfCgU\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 317045,
		"path": "../public/media/josera/culinesse.jpg"
	},
	"/media/josera/indoor.jpg": {
		"type": "image/jpeg",
		"etag": "\"5b935-y2nW0QvVnEb2Fv/3En7kIwRXyVE\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 375093,
		"path": "../public/media/josera/indoor.jpg"
	},
	"/media/josera/kitten-grainfree.jpg": {
		"type": "image/jpeg",
		"etag": "\"40c37-L4CVy9c5DJZJ60Et77Fme/79DQ4\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 265271,
		"path": "../public/media/josera/kitten-grainfree.jpg"
	},
	"/media/josera/kitten.jpg": {
		"type": "image/jpeg",
		"etag": "\"392b9-hyJeKC0OGO61czFM6knI6UUGvPU\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 234169,
		"path": "../public/media/josera/kitten.jpg"
	},
	"/media/josera/largecat.jpg": {
		"type": "image/jpeg",
		"etag": "\"447ed-Xu2yue6xjRLMlFl2fd2YaxS5bos\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 280557,
		"path": "../public/media/josera/largecat.jpg"
	},
	"/media/josera/leger.jpg": {
		"type": "image/jpeg",
		"etag": "\"4daf3-EJ4pySWeu6APs1DOiKW/l6yLbfI\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 318195,
		"path": "../public/media/josera/leger.jpg"
	},
	"/media/josera/senior-grainfree.jpg": {
		"type": "image/jpeg",
		"etag": "\"3ecf0-8DFRe6JYupvzPYmTXYb0jjjpN7A\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 257264,
		"path": "../public/media/josera/senior-grainfree.jpg"
	},
	"/media/josera/senior.jpg": {
		"type": "image/jpeg",
		"etag": "\"3a492-NZ6H11sX5vitqCIif8tBoLU1F2Q\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 238738,
		"path": "../public/media/josera/senior.jpg"
	},
	"/media/josera/naturecat.jpg": {
		"type": "image/jpeg",
		"etag": "\"49f5e-vR622FoztmbM7nSCj6p9YohZVQ4\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 302942,
		"path": "../public/media/josera/naturecat.jpg"
	},
	"/media/josera/marinesse.jpg": {
		"type": "image/jpeg",
		"etag": "\"4fbf3-Fbf7v5NCiMUbxGpMG63mNqXjdxw\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 326643,
		"path": "../public/media/josera/marinesse.jpg"
	},
	"/media/josera/sensicat.jpg": {
		"type": "image/jpeg",
		"etag": "\"4802b-7VRmr3fSfPkJHbl89ok3d90DiDE\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 294955,
		"path": "../public/media/josera/sensicat.jpg"
	},
	"/media/josera-dog/daily-duck.jpg": {
		"type": "image/jpeg",
		"etag": "\"17e32-8A8rU7+ir9b5pudNUbI8N9hs15Q\"",
		"mtime": "2026-12-13T12:42:53.695Z",
		"size": 97842,
		"path": "../public/media/josera-dog/daily-duck.jpg"
	},
	"/media/josera-dog/daily-menu-chicken.jpg": {
		"type": "image/jpeg",
		"etag": "\"17fac-M/bFvr+7Hxj0PD3HKjEOtmV9b+8\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 98220,
		"path": "../public/media/josera-dog/daily-menu-chicken.jpg"
	},
	"/media/josera-dog/daily-menu-salmon.jpg": {
		"type": "image/jpeg",
		"etag": "\"1843d-AFpsm6tEFWHWgJmSDdWqOo67hfI\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 99389,
		"path": "../public/media/josera-dog/daily-menu-salmon.jpg"
	},
	"/media/josera-dog/gastrointestinal-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"14dfc-u6P3BGSbrlEXY2ExPUb3IYOaAJY\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 85500,
		"path": "../public/media/josera-dog/gastrointestinal-hund.jpg"
	},
	"/media/josera-dog/heart-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"1469a-aH36JlVI+XWNKAMDQacmc5BXVaA\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 83610,
		"path": "../public/media/josera-dog/heart-hund.jpg"
	},
	"/media/josera-dog/help-liver-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"d77e-dJvLXlzXchdKSIAu+Pz4ipKO6Ds\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 55166,
		"path": "../public/media/josera-dog/help-liver-hund.jpg"
	},
	"/media/josera-dog/josera-active-nature.jpg": {
		"type": "image/jpeg",
		"etag": "\"18c15-hfDaNfcScVRjAYP+5yOiMu/KYC8\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 101397,
		"path": "../public/media/josera-dog/josera-active-nature.jpg"
	},
	"/media/josera-dog/josera-balance.jpg": {
		"type": "image/jpeg",
		"etag": "\"16fdc-nC+ZbOrwmk3uuz3R3exhAT4bZvQ\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 94172,
		"path": "../public/media/josera-dog/josera-balance.jpg"
	},
	"/media/josera-dog/josera-ente-kartoffel.jpg": {
		"type": "image/jpeg",
		"etag": "\"18546-54GrPIPgVJfOBoeR2xlR7/cXrm4\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 99654,
		"path": "../public/media/josera-dog/josera-ente-kartoffel.jpg"
	},
	"/media/josera-dog/josera-festival.jpg": {
		"type": "image/jpeg",
		"etag": "\"160da-9rvfPVuqIFOxthBqs06TYGh/FVU\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 90330,
		"path": "../public/media/josera-dog/josera-festival.jpg"
	},
	"/media/josera-dog/josera-fiestaplus.jpg": {
		"type": "image/jpeg",
		"etag": "\"18047-LYIa90oJAZbmQiu3DuMP+h4wJgs\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 98375,
		"path": "../public/media/josera-dog/josera-fiestaplus.jpg"
	},
	"/media/josera-dog/josera-gefluegel-menue.jpg": {
		"type": "image/jpeg",
		"etag": "\"18ad8-VCfGJ8C9hFVzkm9u7mI/dEoXXDI\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 101080,
		"path": "../public/media/josera-dog/josera-gefluegel-menue.jpg"
	},
	"/media/josera-dog/josera-herring.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b4e2-5Q07c9XKlouW3Zl0NQPOvz7W/do\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 111842,
		"path": "../public/media/josera-dog/josera-herring.jpg"
	},
	"/media/josera-dog/josera-high-protein-chicken.jpg": {
		"type": "image/jpeg",
		"etag": "\"19bab-i9XFWDQf4dskDpiWecPoA8jgbs4\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 105387,
		"path": "../public/media/josera-dog/josera-high-protein-chicken.jpg"
	},
	"/media/josera-dog/josera-high-protein-sea-fish.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a050-Pe3eRuQ9m0f1aMq5QFWw8LjGqHI\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 106576,
		"path": "../public/media/josera-dog/josera-high-protein-sea-fish.jpg"
	},
	"/media/josera-dog/josera-hypoallergenic.jpg": {
		"type": "image/jpeg",
		"etag": "\"165ae-ZNBVaRqOwEY9VKyK6GZf84ekgVY\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 91566,
		"path": "../public/media/josera-dog/josera-hypoallergenic.jpg"
	},
	"/media/josera-dog/josera-junior-duck-potato-relaunch25.jpg": {
		"type": "image/jpeg",
		"etag": "\"18a0b-H9s/cHC35rXr7sc8hY/zhRGsTrA\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 100875,
		"path": "../public/media/josera-dog/josera-junior-duck-potato-relaunch25.jpg"
	},
	"/media/josera-dog/josera-junior-high-protein-sea-fish.jpg": {
		"type": "image/jpeg",
		"etag": "\"18602-DMzCimdzO/WhVeqNsVpoRauFNM0\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 99842,
		"path": "../public/media/josera-dog/josera-junior-high-protein-sea-fish.jpg"
	},
	"/media/josera-dog/josera-kids.jpg": {
		"type": "image/jpeg",
		"etag": "\"173dc-PD1C0EdKwn8fEx/sBgcCWLyDwAI\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 95196,
		"path": "../public/media/josera-dog/josera-kids.jpg"
	},
	"/media/josera-dog/josera-lachs-kartoffel.jpg": {
		"type": "image/jpeg",
		"etag": "\"179af-VBIm9a481K2UWBCxybaBHUMkL9c\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 96687,
		"path": "../public/media/josera-dog/josera-lachs-kartoffel.jpg"
	},
	"/media/josera-dog/josera-lamm-batate.jpg": {
		"type": "image/jpeg",
		"etag": "\"14b04-oc1JkjVCTdFpNjmHwk/EBkLcJ8M\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 84740,
		"path": "../public/media/josera-dog/josera-lamm-batate.jpg"
	},
	"/media/josera-dog/josera-lamm-reis.jpg": {
		"type": "image/jpeg",
		"etag": "\"166f7-SHWNj9n9NKXYRREbAn4hMgZCD70\"",
		"mtime": "2026-12-13T12:42:53.699Z",
		"size": 91895,
		"path": "../public/media/josera-dog/josera-lamm-reis.jpg"
	},
	"/media/josera-dog/josera-large-breed.jpg": {
		"type": "image/jpeg",
		"etag": "\"18336-OfMLAiTypz7S26Qvpa2H/cJEeUk\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 99126,
		"path": "../public/media/josera-dog/josera-large-breed.jpg"
	},
	"/media/josera-dog/josera-light-vital.jpg": {
		"type": "image/jpeg",
		"etag": "\"15f4b-q4UFdhsql+Kwzq5SxHk/Xw7q3S8\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 89931,
		"path": "../public/media/josera-dog/josera-light-vital.jpg"
	},
	"/media/josera-dog/josera-medi-maxi-duck-sweet-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c7ba-1DuLr3xsxgv7W6NN6SSeDI6n1oM\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 116666,
		"path": "../public/media/josera-dog/josera-medi-maxi-duck-sweet-potato.jpg"
	},
	"/media/josera-dog/josera-medi-maxi-senior-duck-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e5f4-KSHndmWTEhYDrq0WeoiNynHJ4Js\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 124404,
		"path": "../public/media/josera-dog/josera-medi-maxi-senior-duck-potato.jpg"
	},
	"/media/josera-dog/josera-mini-herring.jpg": {
		"type": "image/jpeg",
		"etag": "\"1a5fc-FbNZgPJiqun/ND1pFY1390j0KHc\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 108028,
		"path": "../public/media/josera-dog/josera-mini-herring.jpg"
	},
	"/media/josera-dog/josera-mini-lamb-sweet-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"1808b-2wn9o6dtdAwCwLHai2r79qj2sJs\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 98443,
		"path": "../public/media/josera-dog/josera-mini-lamb-sweet-potato.jpg"
	},
	"/media/josera-dog/josera-mini-senior-chicken-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"166b5-yAMztD0RjUwkUfkjDmzE0s4ECEg\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 91829,
		"path": "../public/media/josera-dog/josera-mini-senior-chicken-rice.jpg"
	},
	"/media/josera-dog/josera-mini-senior.jpg": {
		"type": "image/jpeg",
		"etag": "\"15841-ZHBCokPUdCUaAed5kua5PzMLXwc\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 88129,
		"path": "../public/media/josera-dog/josera-mini-senior.jpg"
	},
	"/media/josera-dog/josera-minideluxe.jpg": {
		"type": "image/jpeg",
		"etag": "\"1687c-bOljXWsgeBr10Ffrj5fmn0JpPyg\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 92284,
		"path": "../public/media/josera-dog/josera-minideluxe.jpg"
	},
	"/media/josera-dog/josera-minijunior.jpg": {
		"type": "image/jpeg",
		"etag": "\"16d11-YCkxnJoIie+mLPWlmUGwx6ZZ0Ns\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 93457,
		"path": "../public/media/josera-dog/josera-minijunior.jpg"
	},
	"/media/josera-dog/josera-miniwell.jpg": {
		"type": "image/jpeg",
		"etag": "\"169ae-bxYLdRyXtx3tolYbLTL9Yxdv+A4\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 92590,
		"path": "../public/media/josera-dog/josera-miniwell.jpg"
	},
	"/media/josera-dog/josera-mother-puppy-salmon-rice.jpg": {
		"type": "image/jpeg",
		"etag": "\"195fc-ZSXXiDK9TUWAvy4QWU2/sxxobdU\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 103932,
		"path": "../public/media/josera-dog/josera-mother-puppy-salmon-rice.jpg"
	},
	"/media/josera-dog/josera-nature-energetic.jpg": {
		"type": "image/jpeg",
		"etag": "\"1898f-//wYbq3Npl3MgfzKgDexCZjGtnA\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 100751,
		"path": "../public/media/josera-dog/josera-nature-energetic.jpg"
	},
	"/media/josera-dog/josera-optiness.jpg": {
		"type": "image/jpeg",
		"etag": "\"17083-dOEElh8Lxk4PotApIKqboqsp1g0\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 94339,
		"path": "../public/media/josera-dog/josera-optiness.jpg"
	},
	"/media/josera-dog/josera-seniorplus.jpg": {
		"type": "image/jpeg",
		"etag": "\"18c93-3GTZlccYxoazEbbi7VIRg7eMIxI\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 101523,
		"path": "../public/media/josera-dog/josera-seniorplus.jpg"
	},
	"/media/josera-dog/josera-sensiadult.jpg": {
		"type": "image/jpeg",
		"etag": "\"16300-I+qQbpsietUvOjRD3HBQ5qh3A1E\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 90880,
		"path": "../public/media/josera-dog/josera-sensiadult.jpg"
	},
	"/media/josera-dog/josera-sensijunior.jpg": {
		"type": "image/jpeg",
		"etag": "\"195a2-2hMVswgTlF8Bb1PxlD/dbfdPR60\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 103842,
		"path": "../public/media/josera-dog/josera-sensijunior.jpg"
	},
	"/media/josera-dog/josera-sensiplus.jpg": {
		"type": "image/jpeg",
		"etag": "\"1768f-BIGNlg9kMY2cUM9qXOz+zMLSfME\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 95887,
		"path": "../public/media/josera-dog/josera-sensiplus.jpg"
	},
	"/media/josera-dog/josera-vegetarian.jpg": {
		"type": "image/jpeg",
		"etag": "\"1c1c2-K12tr+XDBVURkd7MQWv8BRR9AH0\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 115138,
		"path": "../public/media/josera-dog/josera-vegetarian.jpg"
	},
	"/media/josera-dog/josera-youngstar.jpg": {
		"type": "image/jpeg",
		"etag": "\"1806a-JVYGd1Wnc/F+GjF2cMFs4uJQYzc\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 98410,
		"path": "../public/media/josera-dog/josera-youngstar.jpg"
	},
	"/media/josera-dog/mini-duck-potato.jpg": {
		"type": "image/jpeg",
		"etag": "\"18769-hw/Ihw0GkHD/GYx5P49QvcNGhFo\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 100201,
		"path": "../public/media/josera-dog/mini-duck-potato.jpg"
	},
	"/media/josera-dog/mini-salmon-chicken.jpg": {
		"type": "image/jpeg",
		"etag": "\"17742-hZhnKEoOz2v/4M36mQmYaTJkusg\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 96066,
		"path": "../public/media/josera-dog/mini-salmon-chicken.jpg"
	},
	"/media/josera-dog/renal-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"145bb-y9I7ZyFgkZ2XlasfowZJjqTM9yE\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 83387,
		"path": "../public/media/josera-dog/renal-hund.jpg"
	},
	"/media/josera-dog/weight-diabetic-hund.jpg": {
		"type": "image/jpeg",
		"etag": "\"1429c-UxtnzjJoRQjUQ/zLDGpAzuQSgjE\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 82588,
		"path": "../public/media/josera-dog/weight-diabetic-hund.jpg"
	},
	"/site/brand/logo-en.png": {
		"type": "image/png",
		"etag": "\"7435-0Fa9qT21WVzekUU/x0TVTdHO8kA\"",
		"mtime": "2026-12-13T12:42:53.687Z",
		"size": 29749,
		"path": "../public/site/brand/logo-en.png"
	},
	"/site/fonts/vazirmatn-arabic-400.woff2": {
		"type": "font/woff2",
		"etag": "\"5260-dwPyiBtwp8oSHsHihboxM/3GnpQ\"",
		"mtime": "2026-12-13T12:42:53.687Z",
		"size": 21088,
		"path": "../public/site/fonts/vazirmatn-arabic-400.woff2"
	},
	"/site/fonts/vazirmatn-arabic-700.woff2": {
		"type": "font/woff2",
		"etag": "\"54e0-Xdn3XJ0p83u/1ib4DhO4ofpbJtM\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 21728,
		"path": "../public/site/fonts/vazirmatn-arabic-700.woff2"
	},
	"/site/shop/hero-cat.png": {
		"type": "image/png",
		"etag": "\"1d811-rDjIhkD/So2sGAlZ2S4cpqfNfmc\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 120849,
		"path": "../public/site/shop/hero-cat.png"
	},
	"/site/shop/hero-dog.png": {
		"type": "image/png",
		"etag": "\"23671-wJ4aKzJlgZLdlbOA64SqgCfMr1g\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 145009,
		"path": "../public/site/shop/hero-dog.png"
	},
	"/site/shop/hero-plate.jpg": {
		"type": "image/jpeg",
		"etag": "\"54db-+eFeU0uo0s1/NgVkwuCTMxCsL+s\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 21723,
		"path": "../public/site/shop/hero-plate.jpg"
	},
	"/__grok/install/assets/homescreen/glass-puzzle.svg": {
		"type": "image/svg+xml",
		"etag": "\"713-AP2wG8KChAGjse1Fn+f/+vDN+sQ\"",
		"mtime": "2026-12-13T12:42:53.691Z",
		"size": 1811,
		"path": "../public/__grok/install/assets/homescreen/glass-puzzle.svg"
	},
	"/__grok/install/assets/homescreen/glass-share.svg": {
		"type": "image/svg+xml",
		"etag": "\"954-jb3ATcKjqgMOYrA/4w1v21j0Jvg\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 2388,
		"path": "../public/__grok/install/assets/homescreen/glass-share.svg"
	},
	"/__grok/install/assets/homescreen/logo-grok.svg": {
		"type": "image/svg+xml",
		"etag": "\"423-5mXO+yh9KW40jM3to5JlWPhxNK8\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 1059,
		"path": "../public/__grok/install/assets/homescreen/logo-grok.svg"
	},
	"/__grok/install/assets/homescreen/ob-ipad.png": {
		"type": "image/png",
		"etag": "\"18dd3-wlRwrpmBImStuiu+4poVz7ANin4\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 101843,
		"path": "../public/__grok/install/assets/homescreen/ob-ipad.png"
	},
	"/__grok/install/assets/homescreen/ob-phone.png": {
		"type": "image/png",
		"etag": "\"194bc-oZradWHIHO68q2glHU0Gk5ttpWA\"",
		"mtime": "2026-12-13T12:42:53.703Z",
		"size": 103612,
		"path": "../public/__grok/install/assets/homescreen/ob-phone.png"
	},
	"/__grok/install/assets/homescreen/plus.svg": {
		"type": "image/svg+xml",
		"etag": "\"961-sSBPunx/13vbMNAlPxb7UeO3l3A\"",
		"mtime": "2026-12-13T12:42:53.703Z",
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
