import { i as __toESM } from "../_runtime.mjs";
import { C as validMobile, d as formatPhone, l as faDigits, m as normalizePhone, v as personName } from "./format-DeqFFlzV.mjs";
import { S as useNavigate, Z as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as useShop, f as useSmsSession, p as verifyOtp, s as requestOtp } from "./types-Db_wJdnW.mjs";
import { i as Shell, n as Field, s as fieldClass, t as Button } from "./shell-7vxw68uB.mjs";
import { t as adminEnter } from "./api-1U3980Pw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-CdzRZQ00.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RegisterPage() {
	const navigate = useNavigate();
	const sms = useSmsSession();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold text-sea",
			children: "حساب فندق"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-5xl",
			children: "ورود"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterForm, { onDone: async (name, phone) => {
			const clean = normalizePhone(phone);
			const existing = useShop.getState().members.find((member) => member.phone === clean);
			const known = personName(existing?.name);
			if (!known) return "missing";
			useShop.getState().joinClub(known, phone);
			sms.signIn(clean);
			navigate({ to: "/" });
			return "";
		} })
	] });
}
function RegisterForm({ onDone }) {
	const navigate = useNavigate();
	const [entry, setEntry] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [step, setStep] = (0, import_react.useState)("form");
	const [error, setError] = (0, import_react.useState)("");
	const [needSignup, setNeedSignup] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [wait, setWait] = (0, import_react.useState)(0);
	const adminMode = entry.replace(/[^a-zA-Z]/g, "").toUpperCase() === "ADMIN";
	async function send(event) {
		event?.preventDefault();
		if (busy) return;
		if (adminMode) {
			setBusy(true);
			setError("");
			try {
				const result = await adminEnter({ data: { password: "ADMIN" } });
				if (!result.ok) {
					setError(result.error);
					return;
				}
				useShop.getState().unlock();
				navigate({ to: "/admin" });
			} catch {
				setError("ورود مدیر انجام نشد. دوباره بزن.");
			} finally {
				setBusy(false);
			}
			return;
		}
		setError("");
		setNeedSignup(false);
		if (!useShop.getState().ready) {
			setError("یک لحظه صبر کن، بعد دوباره ارسال کد را بزن.");
			return;
		}
		if (!validMobile(entry)) {
			setError("شماره تلفن همراه را مثل ۰۹۱۲۱۲۳۴۵۶۷ بنویس.");
			return;
		}
		const clean = normalizePhone(entry);
		const existing = useShop.getState().members.find((member) => normalizePhone(member.phone) === clean);
		if (!personName(existing?.name)) {
			setNeedSignup(true);
			setError("این شماره ثبت نشده است.");
			return;
		}
		setBusy(true);
		try {
			const result = await requestOtp({ data: { phone: clean } });
			if (!result.ok) {
				setError(result.error);
				return;
			}
			setEntry(clean);
			setStep("code");
			setWait(180);
			const timer = window.setInterval(() => {
				setWait((left) => {
					if (left <= 1) {
						window.clearInterval(timer);
						return 0;
					}
					return left - 1;
				});
			}, 1e3);
		} catch {
			setError("ارسال کد انجام نشد. دوباره بزن.");
		} finally {
			setBusy(false);
		}
	}
	async function verify(event) {
		event.preventDefault();
		if (busy) return;
		setBusy(true);
		setError("");
		setNeedSignup(false);
		const result = await verifyOtp({ data: {
			phone: entry,
			code
		} });
		if (!result.ok) {
			setBusy(false);
			setError(result.error);
			return;
		}
		const next = await onDone(entry.trim(), entry);
		setBusy(false);
		if (next === "missing") setNeedSignup(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 max-w-md rounded-3xl border border-line bg-surface p-5",
		children: [
			adminMode ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-muted",
				children: "شماره تلفن همراه را بنویس تا کد ورود بیاید."
			}),
			step === "form" || adminMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 grid gap-4",
				onSubmit: (event) => void send(event),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: adminMode ? "ورود مدیر" : "شماره تلفن همراه",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: entry,
							onChange: (event) => setEntry(event.target.value),
							autoComplete: "off",
							dir: "ltr",
							placeholder: "09121234567",
							required: true
						})
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-plum",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy,
						children: busy ? "در حال ارسال…" : adminMode ? "ورود" : "ارسال کد"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 grid gap-4",
				onSubmit: (event) => void verify(event),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							"کد برای شماره ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								children: formatPhone(entry)
							}),
							" ارسال شد. تا سه دقیقه معتبر است."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "کد پنج‌رقمی",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: `${fieldClass} tracking-[0.4em]`,
							value: code,
							onChange: (event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 5)),
							inputMode: "numeric",
							autoComplete: "one-time-code",
							dir: "ltr",
							placeholder: "•••••",
							required: true
						})
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-plum",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy || code.length !== 5,
						children: busy ? "در حال ثبت…" : "ورود"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-sm text-sea disabled:text-muted",
						disabled: busy || wait > 0,
						onClick: () => void send(),
						children: wait > 0 ? `ارسال دوباره تا ${faDigits(String(wait))} ثانیه` : "ارسال دوباره"
					})
				]
			}),
			needSignup ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-plum",
				children: [
					"این شماره ثبت نشده است.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/signup",
						className: "font-semibold text-sea",
						children: "برای ثبت نام اینجا کلیک کنید"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted",
				children: [
					"حساب نداری؟",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/signup",
						className: "font-semibold text-sea",
						children: "ثبت نام"
					})
				]
			})
		]
	});
}
//#endregion
export { RegisterPage as component };
