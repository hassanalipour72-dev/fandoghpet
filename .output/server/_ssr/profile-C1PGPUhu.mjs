import { i as __toESM } from "../_runtime.mjs";
import { C as validMobile, S as toman, d as formatPhone, h as num, i as STATUS_LABEL, l as faDigits, m as normalizePhone, o as addressText, r as PAY_LABEL, w as when } from "./format-CIWVtMED.mjs";
import { Z as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as useShop, f as useSmsSession } from "./types-fBb4w00z.mjs";
import { a as areaClass, i as Shell, l as useMember, n as Field, s as fieldClass, t as Button } from "./shell-DuvW8ktV.mjs";
import { i as shamsiMonths, n as formatShamsi, r as parseShamsi, t as daysInShamsiMonth } from "./shamsi-CcSaA_Ag.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-C1PGPUhu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ShamsiDate({ value, onChange, from, to }) {
	const parsed = parseShamsi(value);
	const [year, setYear] = (0, import_react.useState)(parsed.y);
	const [month, setMonth] = (0, import_react.useState)(parsed.m);
	const [day, setDay] = (0, import_react.useState)(parsed.d);
	(0, import_react.useEffect)(() => {
		const next = parseShamsi(value);
		setYear(next.y);
		setMonth(next.m);
		setDay(next.d);
	}, [value]);
	function push(nextYear, nextMonth, nextDay) {
		let dayValue = nextDay;
		if (nextYear && nextMonth && nextDay) {
			const max = daysInShamsiMonth(Number(nextYear), Number(nextMonth));
			if (Number(nextDay) > max) dayValue = String(max);
		}
		setYear(nextYear);
		setMonth(nextMonth);
		setDay(dayValue);
		onChange(formatShamsi(nextYear, nextMonth, dayValue));
	}
	const years = [];
	for (let item = to; item >= from; item -= 1) years.push(item);
	const dayCount = year && month ? daysInShamsiMonth(Number(year), Number(month)) : 31;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-3 gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				className: fieldClass,
				value: year,
				onChange: (event) => push(event.target.value, month, day),
				"aria-label": "سال",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "سال"
				}), years.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: item,
					children: faDigits(String(item))
				}, item))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				className: fieldClass,
				value: month,
				onChange: (event) => push(year, event.target.value, day),
				"aria-label": "ماه",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "ماه"
				}), shamsiMonths().map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: index + 1,
					children: label
				}, label))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				className: fieldClass,
				value: day,
				onChange: (event) => push(year, month, event.target.value),
				"aria-label": "روز",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "روز"
				}), Array.from({ length: dayCount }, (_, index) => String(index + 1)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: item,
					children: faDigits(item)
				}, item))]
			})
		]
	});
}
function blankAddress() {
	return {
		id: `a-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
		province: "",
		city: "",
		line: "",
		mainStreet: "",
		sideStreet: "",
		plaque: "",
		floor: "",
		unit: "",
		postal: ""
	};
}
function filledAddress(item) {
	return {
		...blankAddress(),
		...item,
		id: item.id
	};
}
function ProfilePage() {
	const ready = useShop((state) => state.ready);
	const member = useMember();
	const members = useShop((state) => state.members);
	const orders = useShop((state) => state.orders).filter((order) => order.mine);
	const sms = useSmsSession();
	const person = member ?? members.find((item) => item.phone === sms.phone) ?? null;
	const [tab, setTab] = (0, import_react.useState)("self");
	const [open, setOpen] = (0, import_react.useState)(false);
	const started = Boolean(person && (person.email || person.birth || person.nationalId || person.petName || (person.addresses ?? []).some((item) => addressText(item))));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold text-sea",
			children: "حساب کاربری"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-display text-4xl sm:text-5xl",
			children: person ? person.name : "پروفایل"
		}),
		!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-muted",
			children: "پروفایل را می‌آورم…"
		}) : null,
		ready && !person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-8 text-muted",
			children: [
				"هنوز وارد نشده‌ای.",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/register",
					className: "inline-flex min-h-11 items-center font-semibold text-sea",
					children: "ورود"
				})
			]
		}) : null,
		ready && person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky top-[4.5rem] z-20 mt-5 grid grid-cols-3 gap-1 rounded-full border border-line bg-bg/95 p-1 backdrop-blur-md",
				role: "tablist",
				children: [
					["orders", "سفارش‌ها"],
					["self", "مشخصات"],
					["place", "آدرس‌ها"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": tab === id,
					className: `min-h-11 rounded-full px-2 text-sm font-semibold ${tab === id ? "bg-primary text-primary-ink" : "text-muted"}`,
					onClick: () => setTab(id),
					children: label
				}, id))
			}),
			tab === "orders" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3",
				children: orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-3xl border border-line bg-surface p-5 text-sm text-muted",
					children: "هنوز سفارشی به نام تو نیست."
				}) : orders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-3xl border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: STATUS_LABEL[order.status]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								when(order.createdAt),
								" · ",
								PAY_LABEL[order.pay]
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-semibold tabular-nums",
							children: toman(order.total)
						})
					]
				}, order.id))
			}) : null,
			tab === "self" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 rounded-3xl border border-line bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "موبایل",
							value: formatPhone(person.phone),
							ltr: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "ایمیل",
							value: person.email || "ثبت نشده",
							ltr: Boolean(person.email)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "پت",
							value: [person.petName, person.breed].filter(Boolean).join("، ") || "ثبت نشده"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "lux-btn mt-4 h-12 w-full rounded-full bg-primary px-5 font-semibold text-primary-ink sm:w-auto",
					onClick: () => setOpen((value) => !value),
					children: open ? "بستن" : started ? "ویرایش" : "تکمیل اطلاعات"
				}),
				open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompleteForm, {
					person,
					part: "self"
				}) : null
			] }) : null,
			tab === "place" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompleteForm, {
				person,
				part: "place"
			}) : null
		] }) : null
	] });
}
function CompleteForm({ person, part }) {
	const [name, setName] = (0, import_react.useState)(person.name);
	const [email, setEmail] = (0, import_react.useState)(person.email ?? "");
	const [phone2, setPhone2] = (0, import_react.useState)(person.phone2 ?? "");
	const [birth, setBirth] = (0, import_react.useState)(person.birth ?? "");
	const [nationalId, setNationalId] = (0, import_react.useState)(person.nationalId ?? "");
	const [ownerGender, setOwnerGender] = (0, import_react.useState)(person.ownerGender ?? "");
	const [petName, setPetName] = (0, import_react.useState)(person.petName ?? "");
	const [petSpecies, setPetSpecies] = (0, import_react.useState)(person.petSpecies ?? "");
	const [breed, setBreed] = (0, import_react.useState)(person.breed ?? "");
	const [petGender, setPetGender] = (0, import_react.useState)(person.petGender ?? "");
	const [petBirth, setPetBirth] = (0, import_react.useState)(person.petBirth ?? "");
	const [petAbout, setPetAbout] = (0, import_react.useState)(person.petAbout ?? "");
	const [addresses, setAddresses] = (0, import_react.useState)(person.addresses?.length ? person.addresses.slice(0, 3).map((item) => filledAddress(item)) : person.address ? [filledAddress({
		id: "legacy",
		line: person.address
	})] : [blankAddress()]);
	const [error1, setError1] = (0, import_react.useState)("");
	const [error2, setError2] = (0, import_react.useState)("");
	const [error3, setError3] = (0, import_react.useState)("");
	const [saved1, setSaved1] = (0, import_react.useState)(false);
	const [saved2, setSaved2] = (0, import_react.useState)(false);
	const [saved3, setSaved3] = (0, import_react.useState)(false);
	function keep(patch, setError, setSaved) {
		const result = useShop.getState().updateProfile(person.id, patch);
		if (!result.ok) {
			setError(result.error);
			setSaved(false);
			return;
		}
		setError("");
		setSaved(true);
	}
	function savePerson(event) {
		event.preventDefault();
		const parts = name.trim().split(/\s+/);
		if (parts.length < 2 || parts.some((part) => part.length < 2)) {
			setError1("نام و نام خانوادگی را در یک کادر بنویس.");
			setSaved1(false);
			return;
		}
		if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			setError1("ایمیل درست نیست.");
			setSaved1(false);
			return;
		}
		if (nationalId.trim() && !/^\d{10}$/.test(nationalId)) {
			setError1("کد ملی باید ۱۰ رقم باشد.");
			setSaved1(false);
			return;
		}
		keep({
			name: name.trim(),
			email: email.trim(),
			birth,
			nationalId,
			ownerGender: ownerGender || void 0
		}, setError1, setSaved1);
	}
	function savePet(event) {
		event.preventDefault();
		keep({
			petName: petName.trim(),
			petSpecies: petSpecies || void 0,
			breed: breed.trim(),
			petGender: petGender || void 0,
			petBirth,
			petAbout: petAbout.trim()
		}, setError2, setSaved2);
	}
	function saveAddress(event) {
		event.preventDefault();
		if (phone2.trim() && !validMobile(phone2)) {
			setError3("شماره تماس دوم را مثل ۰۹۱۲۱۲۳۴۵۶۷ بنویس.");
			setSaved3(false);
			return;
		}
		if (phone2.trim() && normalizePhone(phone2) === person.phone) {
			setError3("شماره دوم باید با شماره باشگاه فرق داشته باشد.");
			setSaved3(false);
			return;
		}
		const nextAddresses = addresses.map((item) => ({
			...item,
			province: item.province.trim(),
			city: item.city.trim(),
			line: item.line.trim(),
			mainStreet: item.mainStreet.trim(),
			sideStreet: item.sideStreet.trim(),
			plaque: item.plaque.trim(),
			floor: item.floor.trim(),
			unit: item.unit.trim(),
			postal: item.postal.replace(/\D/g, "")
		})).filter((item) => addressText(item)).slice(0, 3);
		if (nextAddresses.some((item) => item.postal && !/^\d{10}$/.test(item.postal))) {
			setError3("کد پستی اگر نوشته شود باید ۱۰ رقم باشد.");
			setSaved3(false);
			return;
		}
		keep({
			phone2: phone2.trim() ? normalizePhone(phone2) : "",
			addresses: nextAddresses
		}, setError3, setSaved3);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4 grid gap-4",
		children: part === "self" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-4 rounded-3xl border border-line bg-surface p-5",
			onSubmit: savePerson,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "خودم"
				}),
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
					label: "ایمیل",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: email,
						onChange: (event) => setEmail(event.target.value),
						type: "email",
						dir: "ltr",
						placeholder: "اختیاری"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "شماره موبایل / شماره باشگاه مشتریان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: formatPhone(person.phone),
						dir: "ltr",
						readOnly: true,
						disabled: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "تاریخ تولد",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShamsiDate, {
						value: birth,
						onChange: setBirth,
						from: 1300,
						to: 1405
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "کد ملی",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: nationalId,
						onChange: (event) => setNationalId(event.target.value.replace(/\D/g, "").slice(0, 10)),
						inputMode: "numeric",
						dir: "ltr"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "جنسیت",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: ownerGender,
						onChange: (event) => setOwnerGender(event.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "انتخاب کن"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "female",
								children: "زن"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "male",
								children: "مرد"
							})
						]
					})
				}),
				error1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-plum",
					children: error1
				}) : null,
				saved1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-sea",
					children: "این بخش ذخیره شد."
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "ذخیره"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-4 rounded-3xl border border-line bg-surface p-5",
			onSubmit: savePet,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "پت"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "نوع پت",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: petSpecies,
						onChange: (event) => setPetSpecies(event.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "انتخاب کن"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "dog",
								children: "سگ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "cat",
								children: "گربه"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "نژاد پت",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: breed,
						onChange: (event) => setBreed(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "نام پت",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: petName,
						onChange: (event) => setPetName(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "جنسیت پت",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: petGender,
						onChange: (event) => setPetGender(event.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "انتخاب کن"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "female",
								children: "ماده"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "male",
								children: "نر"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "تاریخ تولد پت",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShamsiDate, {
						value: petBirth,
						onChange: setPetBirth,
						from: 1380,
						to: 1405
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "درباره بچه خودتون بنویسید",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: areaClass,
						value: petAbout,
						onChange: (event) => setPetAbout(event.target.value)
					})
				}),
				error2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-plum",
					children: error2
				}) : null,
				saved2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-sea",
					children: "این بخش ذخیره شد."
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "ذخیره"
				})
			]
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-4 rounded-3xl border border-line bg-surface p-5",
			onSubmit: saveAddress,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "آدرس"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "شماره تماس دوم",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: phone2,
						onChange: (event) => setPhone2(event.target.value),
						inputMode: "tel",
						dir: "ltr",
						placeholder: "اختیاری",
						autoComplete: "tel"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3",
					children: [addresses.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 rounded-2xl border border-line p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-semibold",
									children: ["آدرس ", num(index + 1)]
								}), addresses.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-sm text-plum",
									onClick: () => setAddresses(addresses.filter((row) => row.id !== item.id)),
									children: "حذف"
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "استان",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									value: item.province,
									onChange: (event) => setAddresses(addresses.map((row) => row.id === item.id ? {
										...row,
										province: event.target.value
									} : row))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "شهر",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									value: item.city,
									onChange: (event) => setAddresses(addresses.map((row) => row.id === item.id ? {
										...row,
										city: event.target.value
									} : row))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "آدرس",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: areaClass,
									value: item.line,
									placeholder: "خیابان، کوچه",
									onChange: (event) => setAddresses(addresses.map((row) => row.id === item.id ? {
										...row,
										line: event.target.value
									} : row))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "پلاک",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass,
										value: item.plaque,
										inputMode: "numeric",
										onChange: (event) => setAddresses(addresses.map((row) => row.id === item.id ? {
											...row,
											plaque: event.target.value
										} : row))
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "واحد",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass,
										value: item.unit,
										inputMode: "numeric",
										onChange: (event) => setAddresses(addresses.map((row) => row.id === item.id ? {
											...row,
											unit: event.target.value
										} : row))
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "کد پستی",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: fieldClass,
									value: item.postal,
									inputMode: "numeric",
									dir: "ltr",
									onChange: (event) => setAddresses(addresses.map((row) => row.id === item.id ? {
										...row,
										postal: event.target.value.replace(/\D/g, "").slice(0, 10)
									} : row))
								})
							})
						]
					}, item.id)), addresses.length < 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full border border-line text-sm font-semibold",
						onClick: () => setAddresses([...addresses, blankAddress()]),
						children: "+ آدرس دیگر"
					}) : null]
				}),
				error3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-plum",
					children: error3
				}) : null,
				saved3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-sea",
					children: "این بخش ذخیره شد."
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "ذخیره آدرس"
				})
			]
		})
	});
}
function Row({ label, value, ltr }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1 border-b border-line py-3 text-sm last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			dir: ltr ? "ltr" : void 0,
			className: ltr ? "text-left" : void 0,
			children: value
		})]
	});
}
//#endregion
export { ProfilePage as component };
