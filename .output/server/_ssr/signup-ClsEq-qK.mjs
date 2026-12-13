import { i as __toESM } from "../_runtime.mjs";
import { c as formatPhone, h as validMobile, l as normalizePhone, s as faDigits } from "./format-i80UpZuF.mjs";
import { S as useNavigate, Z as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as useSmsSession, i as requestOtp, l as verifyOtp, s as useShop } from "./store-Bzk7uykT.mjs";
import { a as Shell, c as fieldClass, n as Field, t as Button } from "./shell-DmShd7Fo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signup-ClsEq-qK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SignupPage() {
	const navigate = useNavigate();
	const sms = useSmsSession();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold text-sea",
			children: "حساب فندق"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-5xl",
			children: "ثبت نام"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignupForm, { onDone: async (profile) => {
			const joined = useShop.getState().joinClub(profile.name, profile.phone, { email: profile.email });
			if (!joined.ok) return joined.error;
			sms.signIn(profile.phone);
			navigate({ to: "/" });
			return "";
		} })
	] });
}
function SignupForm({ onDone }) {
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [step, setStep] = (0, import_react.useState)("form");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [wait, setWait] = (0, import_react.useState)(0);
	async function send(event) {
		event?.preventDefault();
		if (busy) return;
		const parts = name.trim().split(/\s+/);
		if (parts.length < 2 || parts.some((part) => part.length < 2)) {
			setError("نام و نام خانوادگی را در یک کادر بنویس.");
			return;
		}
		if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			setError("ایمیل درست نیست.");
			return;
		}
		if (!validMobile(phone)) {
			setError("شماره تلفن همراه را مثل ۰۹۱۲۱۲۳۴۵۶۷ بنویس.");
			return;
		}
		setBusy(true);
		setError("");
		const result = await requestOtp({ data: { phone } });
		setBusy(false);
		if (!result.ok) {
			setError(result.error);
			return;
		}
		setPhone(normalizePhone(phone));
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
	}
	async function verify(event) {
		event.preventDefault();
		if (busy) return;
		setBusy(true);
		setError("");
		const result = await verifyOtp({ data: {
			phone,
			code
		} });
		if (!result.ok) {
			setBusy(false);
			setError(result.error);
			return;
		}
		const problem = await onDone({
			name: name.trim(),
			phone,
			email: email.trim() || void 0
		});
		if (problem) setError(problem);
		setBusy(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 max-w-md rounded-3xl border border-line bg-surface p-5",
		children: [step === "form" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-4",
			onSubmit: (event) => void send(event),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "نام و نام خانوادگی",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: name,
						onChange: (event) => setName(event.target.value),
						autoComplete: "name",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "EMAIL",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: email,
						onChange: (event) => setEmail(event.target.value),
						type: "email",
						dir: "ltr",
						autoComplete: "email",
						placeholder: "اختیاری"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "شماره تلفن همراه",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: phone,
						onChange: (event) => setPhone(event.target.value),
						inputMode: "tel",
						autoComplete: "tel",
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
					children: busy ? "در حال ارسال…" : "ثبت نام"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-4",
			onSubmit: (event) => void verify(event),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"کد برای شماره ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "ltr",
							children: formatPhone(phone)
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
					children: busy ? "در حال ثبت…" : "ثبت نام"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-sm text-sea disabled:text-muted",
					disabled: busy || wait > 0,
					onClick: () => void send(),
					children: wait > 0 ? `ارسال دوباره تا ${faDigits(String(wait))} ثانیه` : "ارسال دوباره"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-sm text-muted",
			children: [
				"حساب داری؟",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/register",
					className: "font-semibold text-sea",
					children: "ورود"
				})
			]
		})]
	});
}
//#endregion
export { SignupPage as component };
