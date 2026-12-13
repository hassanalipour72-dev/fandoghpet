import { g as validMobile, l as normalizePhone } from "./format-B8vmvxiQ.mjs";
import { i as useSession$1 } from "./ssr.mjs";
import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { join } from "node:path";
import { mkdir, readFile, writeFile } from "node:fs/promises";
//#region node_modules/.nitro/vite/services/ssr/assets/otp.server-CMOZfwIl.js
var DIR = join(process.cwd(), ".data");
var FILE = join(DIR, "sms-ir.json");
var SMS_URL = "https://api.sms.ir/v1/send/verify";
var CODE_TTL = 180;
var RESEND_SEC = 180;
var MAX_TRIES = 5;
function hint(key) {
	if (key.length < 4) return key ? "ذخیره شده" : "";
	return `••••${key.slice(-4)}`;
}
async function readStored() {
	try {
		const raw = await readFile(FILE, "utf8");
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
async function writeStored(next) {
	await mkdir(DIR, { recursive: true });
	await writeFile(FILE, JSON.stringify(next), { mode: 384 });
}
async function secret() {
	const fromEnv = process.env.SMS_SESSION_SECRET?.trim();
	if (fromEnv && fromEnv.length >= 32) return fromEnv;
	const stored = await readStored();
	if (stored.secret && stored.secret.length >= 32) return stored.secret;
	const made = randomBytes(32).toString("hex");
	await writeStored({
		...stored,
		secret: made
	});
	return made;
}
async function templateParam(creds) {
	try {
		const body = await (await fetch("https://api.sms.ir/v1/templates?PageSize=100&PageNumber=1", { headers: {
			Accept: "application/json",
			"x-api-key": creds.apiKey
		} })).json();
		const name = (Array.isArray(body.data) ? body.data : []).find((item) => {
			if (!item || typeof item !== "object") return false;
			return String(item.id) === creds.templateId;
		})?.parameters?.[0]?.name?.trim();
		if (name) return name;
	} catch {}
	return creds.param;
}
async function credentials() {
	const stored = await readStored();
	return {
		apiKey: process.env.SMS_IR_API_KEY?.trim() || stored.apiKey?.trim() || "",
		templateId: process.env.SMS_IR_TEMPLATE_ID?.trim() || stored.templateId?.trim() || "874215",
		param: (process.env.SMS_IR_PARAM?.trim() || stored.param?.trim() || "CONTACTS").replace(/#/g, "")
	};
}
async function smsPublic() {
	const { apiKey, templateId, param } = await credentials();
	return {
		configured: Boolean(apiKey && /^\d+$/.test(templateId)),
		templateId,
		param,
		keyHint: hint(apiKey)
	};
}
async function saveSmsSettings(input) {
	const templateId = input.templateId.trim();
	const param = input.param.trim().replace(/#/g, "") || "CODE";
	if (!/^\d{1,12}$/.test(templateId)) return {
		ok: false,
		error: "شناسه قالب فقط عدد است."
	};
	if (!/^[A-Za-z][A-Za-z0-9_]{0,31}$/.test(param)) return {
		ok: false,
		error: "نام پارامتر مثل CODE باشد، بدون #."
	};
	const stored = await readStored();
	const apiKey = input.apiKey.trim() || stored.apiKey || "";
	if (apiKey.length < 8) return {
		ok: false,
		error: "کلید API را از پنل sms.ir بگذار."
	};
	await writeStored({
		...stored,
		apiKey,
		templateId,
		param
	});
	return { ok: true };
}
function mac(secretKey, phone, code) {
	return createHmac("sha256", secretKey).update(`${phone}.${code}`).digest("hex");
}
function same(a, b) {
	const left = Buffer.from(a);
	const right = Buffer.from(b);
	if (left.length !== right.length) return false;
	return timingSafeEqual(left, right);
}
async function otpSession(password) {
	return useSession$1({
		password,
		name: "fandogh-otp",
		maxAge: CODE_TTL
	});
}
async function authSession(password) {
	return useSession$1({
		password,
		name: "fandogh",
		maxAge: 2592e3
	});
}
async function currentPhone() {
	const phone = (await authSession(await secret())).data.phone;
	return validMobile(phone ?? "") ? normalizePhone(phone ?? "") : null;
}
async function signOut() {
	await (await authSession(await secret())).clear();
}
async function sendLoginCode(rawPhone) {
	const phone = normalizePhone(rawPhone);
	if (!validMobile(phone)) return {
		ok: false,
		error: "موبایل را مثل ۰۹۱۲۱۲۳۴۵۶۷ بنویس."
	};
	const creds = await credentials();
	if (!creds.apiKey || !/^\d+$/.test(creds.templateId)) return {
		ok: false,
		error: "ارسال پیامک هنوز در پنل مدیریت وصل نشده."
	};
	const password = await secret();
	const pending = await otpSession(password);
	const now = Date.now();
	if (pending.data.phone === phone && pending.data.iat && now - pending.data.iat < RESEND_SEC * 1e3) return {
		ok: false,
		error: `کد را همین الان فرستادیم. ${Math.ceil((RESEND_SEC * 1e3 - (now - pending.data.iat)) / 1e3)} ثانیه دیگر دوباره بزن.`
	};
	const code = String(randomInt(0, 1e5)).padStart(5, "0");
	const param = await templateParam(creds);
	const mobile = phone.replace(/^0/, "");
	const response = await fetch(SMS_URL, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "text/plain",
			"x-api-key": creds.apiKey
		},
		body: JSON.stringify({
			mobile,
			templateId: Number(creds.templateId),
			parameters: [{
				name: param,
				value: code
			}]
		})
	});
	const text = await response.text();
	let payload = {};
	try {
		payload = JSON.parse(text);
	} catch {
		payload = {};
	}
	if (!response.ok || payload.status !== 1) return {
		ok: false,
		error: payload.message?.trim() || "sms.ir کد را نفرستاد. کلید و شناسه قالب را چک کن."
	};
	await pending.update({
		phone,
		mac: mac(password, phone, code),
		iat: now,
		tries: 0
	});
	return {
		ok: true,
		phone
	};
}
async function verifyLoginCode(rawPhone, rawCode) {
	const phone = normalizePhone(rawPhone);
	const code = rawCode.replace(/\D/g, "");
	if (!validMobile(phone)) return {
		ok: false,
		error: "شماره را دوباره بنویس."
	};
	if (!/^\d{5}$/.test(code)) return {
		ok: false,
		error: "کد پنج رقم است."
	};
	const password = await secret();
	const pending = await otpSession(password);
	if (pending.data.phone !== phone || !pending.data.mac || !pending.data.iat) return {
		ok: false,
		error: "اول درخواست کد بده."
	};
	if (Date.now() - pending.data.iat > CODE_TTL * 1e3) {
		await pending.clear();
		return {
			ok: false,
			error: "کد سوخت. سه دقیقه گذشته. یک کد تازه بگیر."
		};
	}
	if ((pending.data.tries ?? 0) >= MAX_TRIES) {
		await pending.clear();
		return {
			ok: false,
			error: "تلاش‌ها تمام شد. یک کد تازه بگیر."
		};
	}
	if (!same(pending.data.mac, mac(password, phone, code))) {
		await pending.update({ tries: (pending.data.tries ?? 0) + 1 });
		return {
			ok: false,
			error: "این کد درست نیست."
		};
	}
	await (await authSession(password)).update({ phone });
	await pending.clear();
	return {
		ok: true,
		phone
	};
}
//#endregion
export { currentPhone, saveSmsSettings, sendLoginCode, signOut, smsPublic, verifyLoginCode };
