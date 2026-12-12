import { i as useSession$1 } from "./ssr.mjs";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { join } from "node:path";
import { mkdir, readFile, writeFile } from "node:fs/promises";
//#region node_modules/.nitro/vite/services/ssr/assets/gate.server-D3YGjP4b.js
var FILE = join(process.cwd(), ".data", "admin.json");
var DEFAULT_PIN = "1234";
function same(a, b) {
	const left = Buffer.alloc(8);
	const right = Buffer.alloc(8);
	Buffer.from(a).copy(left);
	Buffer.from(b).copy(right);
	return a.length === b.length && timingSafeEqual(left, right);
}
async function readStored() {
	try {
		const parsed = JSON.parse(await readFile(FILE, "utf8"));
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
async function writeStored(next) {
	await mkdir(join(process.cwd(), ".data"), { recursive: true });
	await writeFile(FILE, JSON.stringify(next), { mode: 384 });
}
async function secret() {
	const stored = await readStored();
	if (stored.secret && stored.secret.length >= 32) return stored.secret;
	const made = randomBytes(32).toString("hex");
	await writeStored({
		...stored,
		secret: made
	});
	return made;
}
async function pin() {
	const stored = await readStored();
	return stored.pin && /^\d{4,8}$/.test(stored.pin) ? stored.pin : DEFAULT_PIN;
}
async function session() {
	return useSession$1({
		password: await secret(),
		name: "fandogh-admin",
		maxAge: 43200
	});
}
async function adminOpen() {
	return (await session()).data.ok === true;
}
async function adminEnter(password) {
	if (password.trim().toUpperCase() !== "ADMIN") return {
		ok: false,
		error: "کلمه ADMIN را بنویس."
	};
	await (await session()).update({ ok: true });
	return { ok: true };
}
async function adminLeave() {
	await (await session()).clear();
}
async function adminChange(current, next) {
	if (!await adminOpen()) return {
		ok: false,
		error: "اول وارد پنل شو."
	};
	if (!same(current.trim(), await pin())) return {
		ok: false,
		error: "رمز فعلی درست نیست."
	};
	const clean = next.trim();
	if (!/^\d{4,8}$/.test(clean)) return {
		ok: false,
		error: "رمز جدید باید ۴ تا ۸ رقم باشد."
	};
	await writeStored({
		...await readStored(),
		pin: clean
	});
	return { ok: true };
}
//#endregion
export { adminChange, adminEnter, adminLeave, adminOpen };
