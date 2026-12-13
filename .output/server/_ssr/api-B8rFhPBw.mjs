import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-B8rFhPBw.js
function asRecord(input) {
	return input && typeof input === "object" ? input : {};
}
var adminSession_createServerFn_handler = createServerRpc({
	id: "1bb4d2fab990dae3d8192f2cc000547aa23625ef5341fb32d082671f8471b420",
	name: "adminSession",
	filename: "src/lib/admin/api.ts"
}, (opts) => adminSession.__executeServer(opts));
var adminSession = createServerFn({ method: "GET" }).handler(adminSession_createServerFn_handler, async () => {
	const { adminOpen } = await import("./gate.server-CTFW3LbM.mjs");
	return { ok: await adminOpen() };
});
var adminEnter_createServerFn_handler = createServerRpc({
	id: "f0294752bf1d1377cc3a4d8fff49fbb201c968742491a0d884260f807c99f9bb",
	name: "adminEnter",
	filename: "src/lib/admin/api.ts"
}, (opts) => adminEnter.__executeServer(opts));
var adminEnter = createServerFn({ method: "POST" }).validator((input) => ({ password: String(asRecord(input).password ?? "") })).handler(adminEnter_createServerFn_handler, async ({ data }) => {
	const { adminEnter: enter } = await import("./gate.server-CTFW3LbM.mjs");
	return enter(data.password);
});
var adminLeave_createServerFn_handler = createServerRpc({
	id: "e9257c7f38ed811d03bc0a609e6a6c5d1e6bfc621c004490e957fd8f581a603b",
	name: "adminLeave",
	filename: "src/lib/admin/api.ts"
}, (opts) => adminLeave.__executeServer(opts));
var adminLeave = createServerFn({ method: "POST" }).handler(adminLeave_createServerFn_handler, async () => {
	const { adminLeave: leave } = await import("./gate.server-CTFW3LbM.mjs");
	await leave();
	return { ok: true };
});
var adminChange_createServerFn_handler = createServerRpc({
	id: "cd4bbdd67d021470278d2f616cc7c13710e0ebaefb94bf6a6e635336496fe714",
	name: "adminChange",
	filename: "src/lib/admin/api.ts"
}, (opts) => adminChange.__executeServer(opts));
var adminChange = createServerFn({ method: "POST" }).validator((input) => {
	const record = asRecord(input);
	return {
		current: String(record.current ?? ""),
		next: String(record.next ?? "")
	};
}).handler(adminChange_createServerFn_handler, async ({ data }) => {
	const { adminChange: change } = await import("./gate.server-CTFW3LbM.mjs");
	return change(data.current, data.next);
});
//#endregion
export { adminChange_createServerFn_handler, adminEnter_createServerFn_handler, adminLeave_createServerFn_handler, adminSession_createServerFn_handler };
