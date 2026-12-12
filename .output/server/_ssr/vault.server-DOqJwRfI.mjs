import { join } from "node:path";
import { mkdir, readFile, writeFile } from "node:fs/promises";
//#region node_modules/.nitro/vite/services/ssr/assets/vault.server-DOqJwRfI.js
var DATA_DIR = process.env.SHOP_DATA_DIR?.trim() || join(process.cwd(), ".data");
var FILE = join(DATA_DIR, "shop.json");
var BACKUP = join(process.cwd(), "artifacts", "fandogh-backup", "shop.json");
var memory = null;
async function readShopFile() {
	if (memory) return memory.data;
	try {
		const text = await readFile(FILE, "utf8");
		const parsed = JSON.parse(text);
		if (!parsed || typeof parsed !== "object") return null;
		memory = {
			text,
			data: parsed
		};
		return parsed;
	} catch {
		return null;
	}
}
async function writeShopFile(data) {
	const text = JSON.stringify(data);
	if (memory?.text === text) return;
	memory = {
		text,
		data
	};
	await mkdir(DATA_DIR, { recursive: true });
	await writeFile(FILE, text, { mode: 384 });
	mkdir(join(process.cwd(), "artifacts", "fandogh-backup"), { recursive: true }).then(() => writeFile(BACKUP, text));
}
//#endregion
export { readShopFile, writeShopFile };
