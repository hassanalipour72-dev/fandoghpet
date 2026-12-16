import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-DTlSvW06.js
function asRecord(input) {
	return input && typeof input === "object" ? input : {};
}
var currentLogin_createServerFn_handler = createServerRpc({
	id: "1cfcb7738d1cc54d65d7a3251401d4dad53af10584b70481cf7ed8d77adb94a4",
	name: "currentLogin",
	filename: "src/lib/sms/api.ts"
}, (opts) => currentLogin.__executeServer(opts));
var currentLogin = createServerFn({ method: "GET" }).handler(currentLogin_createServerFn_handler, async () => {
	const { currentPhone } = await import("./otp.server-Cp7CKrCE.mjs");
	return { phone: await currentPhone() };
});
var requestOtp_createServerFn_handler = createServerRpc({
	id: "4d3de629962fbc022d6dd469638d9997e80584631cde486af0cd66c089f12aa1",
	name: "requestOtp",
	filename: "src/lib/sms/api.ts"
}, (opts) => requestOtp.__executeServer(opts));
var requestOtp = createServerFn({ method: "POST" }).validator((input) => ({ phone: String(asRecord(input).phone ?? "") })).handler(requestOtp_createServerFn_handler, async ({ data }) => {
	const { sendLoginCode } = await import("./otp.server-Cp7CKrCE.mjs");
	return sendLoginCode(data.phone);
});
var verifyOtp_createServerFn_handler = createServerRpc({
	id: "2ef9995dfaf60a498c3f1417cafcd86a5a456ae4c1bba7ded1efe21f1cb84908",
	name: "verifyOtp",
	filename: "src/lib/sms/api.ts"
}, (opts) => verifyOtp.__executeServer(opts));
var verifyOtp = createServerFn({ method: "POST" }).validator((input) => {
	const record = asRecord(input);
	return {
		phone: String(record.phone ?? ""),
		code: String(record.code ?? "")
	};
}).handler(verifyOtp_createServerFn_handler, async ({ data }) => {
	const { verifyLoginCode } = await import("./otp.server-Cp7CKrCE.mjs");
	return verifyLoginCode(data.phone, data.code);
});
var logoutSms_createServerFn_handler = createServerRpc({
	id: "766fa34c5cc81fe89a37b38ad71abc8911cbf03a7f26083e5562180b344876dd",
	name: "logoutSms",
	filename: "src/lib/sms/api.ts"
}, (opts) => logoutSms.__executeServer(opts));
var logoutSms = createServerFn({ method: "POST" }).handler(logoutSms_createServerFn_handler, async () => {
	const { signOut } = await import("./otp.server-Cp7CKrCE.mjs");
	await signOut();
	return { ok: true };
});
var smsStatus_createServerFn_handler = createServerRpc({
	id: "414c109e978c4e043d772a094f4cbbce1598eb927259628e4295d638158e711b",
	name: "smsStatus",
	filename: "src/lib/sms/api.ts"
}, (opts) => smsStatus.__executeServer(opts));
var smsStatus = createServerFn({ method: "GET" }).handler(smsStatus_createServerFn_handler, async () => {
	const { smsPublic } = await import("./otp.server-Cp7CKrCE.mjs");
	return smsPublic();
});
var saveSms_createServerFn_handler = createServerRpc({
	id: "770d8f0b72f59f10d968a6284ee229cf4f55c4718fa81d383deaa3d3d11e0085",
	name: "saveSms",
	filename: "src/lib/sms/api.ts"
}, (opts) => saveSms.__executeServer(opts));
var saveSms = createServerFn({ method: "POST" }).validator((input) => {
	const record = asRecord(input);
	return {
		apiKey: String(record.apiKey ?? ""),
		templateId: String(record.templateId ?? ""),
		param: String(record.param ?? "CODE")
	};
}).handler(saveSms_createServerFn_handler, async ({ data }) => {
	const { saveSmsSettings } = await import("./otp.server-Cp7CKrCE.mjs");
	return saveSmsSettings(data);
});
var sendTestSms_createServerFn_handler = createServerRpc({
	id: "b7e41f652228da2d106d7957aeda1afc32cb2fdad9e6a4656bfe99a99b3469ff",
	name: "sendTestSms",
	filename: "src/lib/sms/api.ts"
}, (opts) => sendTestSms.__executeServer(opts));
var sendTestSms = createServerFn({ method: "POST" }).validator((input) => ({ phone: String(asRecord(input).phone ?? "") })).handler(sendTestSms_createServerFn_handler, async ({ data }) => {
	const { sendLoginCode } = await import("./otp.server-Cp7CKrCE.mjs");
	return sendLoginCode(data.phone);
});
//#endregion
export { currentLogin_createServerFn_handler, logoutSms_createServerFn_handler, requestOtp_createServerFn_handler, saveSms_createServerFn_handler, sendTestSms_createServerFn_handler, smsStatus_createServerFn_handler, verifyOtp_createServerFn_handler };
