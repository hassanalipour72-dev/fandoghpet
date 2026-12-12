//#region node_modules/.nitro/vite/services/ssr/assets/media-DjlbbgwB.js
function shrinkPhoto(file) {
	return new Promise((resolve, reject) => {
		const url = URL.createObjectURL(file);
		const image = new Image();
		image.onload = () => {
			const scale = Math.min(1, 900 / Math.max(image.width, image.height));
			const canvas = document.createElement("canvas");
			canvas.width = Math.max(1, Math.round(image.width * scale));
			canvas.height = Math.max(1, Math.round(image.height * scale));
			const ctx = canvas.getContext("2d");
			if (!ctx) {
				URL.revokeObjectURL(url);
				reject(/* @__PURE__ */ new Error("تصویر خوانده نشد."));
				return;
			}
			ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
			URL.revokeObjectURL(url);
			resolve(canvas.toDataURL("image/jpeg", .72));
		};
		image.onerror = () => {
			URL.revokeObjectURL(url);
			reject(/* @__PURE__ */ new Error("این فایل عکس نیست."));
		};
		image.src = url;
	});
}
function aparatEmbed(input) {
	const text = input.trim();
	if (!text) return "";
	const hash = text.match(/videohash\/([^/?#]+)/i)?.[1] ?? text.match(/aparat\.com\/v\/([^/?#]+)/i)?.[1];
	if (!hash) return "";
	return `https://www.aparat.com/video/video/embed/videohash/${hash}/vt/frame`;
}
//#endregion
export { shrinkPhoto as n, aparatEmbed as t };
