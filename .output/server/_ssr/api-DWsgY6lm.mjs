import { t as createServerFn } from "./ssr.mjs";
import { n as createSsrRpc } from "./store-Bzk7uykT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-DWsgY6lm.js
function asRecord(input) {
	return input && typeof input === "object" ? input : {};
}
var adminSession = createServerFn({ method: "GET" }).handler(createSsrRpc("1bb4d2fab990dae3d8192f2cc000547aa23625ef5341fb32d082671f8471b420"));
var adminEnter = createServerFn({ method: "POST" }).validator((input) => ({ password: String(asRecord(input).password ?? "") })).handler(createSsrRpc("f0294752bf1d1377cc3a4d8fff49fbb201c968742491a0d884260f807c99f9bb"));
createServerFn({ method: "POST" }).handler(createSsrRpc("e9257c7f38ed811d03bc0a609e6a6c5d1e6bfc621c004490e957fd8f581a603b"));
createServerFn({ method: "POST" }).validator((input) => {
	const record = asRecord(input);
	return {
		current: String(record.current ?? ""),
		next: String(record.next ?? "")
	};
}).handler(createSsrRpc("cd4bbdd67d021470278d2f616cc7c13710e0ebaefb94bf6a6e635336496fe714"));
//#endregion
export { adminSession as n, adminEnter as t };
