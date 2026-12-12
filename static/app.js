/* =========================================
   EMPIRE ATM — Frontend logic
   كل العمليات بتتنفذ على السيرفر (server.py)
   اللي بيستخدم BankAccount و Transaction بتوع الفريق
   ========================================= */

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Translations ---------- */
const I18N = {
  en: {
    brand_sub: "Smart Banking Simulator",
    wallet_title: "My Wallet",
    wallet_hint: "Click a card to insert it into the ATM",
    new_card: "+ Issue New Card",
    no_cards: "No cards yet — issue one!",
    in_atm: "INSIDE ATM",
    blocked_badge: "BLOCKED",
    k_cancel: "Cancel", k_clear: "Clear", k_enter: "Enter", k_help: "Help",
    p_card: "Insert card", p_receipt: "Receipt", p_cash: "Take cash",
    foot: "Cover the keypad while entering your PIN",
    credits: "EMPIRE TEAM — ATM System Project · Python OOP + Web UI",

    welcome_title: "Welcome to",
    welcome_body: "Please insert your card",
    welcome_sub: "Click any card from your wallet",
    opt_no_card: "Login without card",
    opt_lang: "العربية",
    reading: "Reading your card...",
    please_wait: "Please wait",

    acc_title: "Enter your account number",
    acc_hint: "Use the keypad, then press ENTER",
    pin_title: "Enter your PIN",
    pin_hint: "4 digits — then press ENTER",
    card_of: "Account: {n}",
    verifying: "Verifying...",

    opt_cancel: "Cancel",
    opt_confirm: "Confirm",
    opt_back: "Back",
    opt_main: "Main menu",
    opt_another: "Another transaction",
    opt_exit: "Exit",
    opt_receipt: "Print receipt",

    menu_title: "Hello, {name}",
    menu_sub: "Please choose a transaction",
    m_withdraw: "Cash Withdrawal",
    m_deposit: "Cash Deposit",
    m_balance: "Balance Inquiry",
    m_history: "Transaction History",
    m_pin: "Change PIN",
    m_info: "Account Information",
    m_lang: "العربية",
    m_exit: "Exit",

    wd_title: "Cash Withdrawal",
    wd_sub: "Choose an amount",
    other_amount: "Other amount",
    wd_other: "Enter withdrawal amount",
    dep_title: "Cash Deposit",
    dep_sub: "Choose or type the amount, then ENTER",
    amount_hint: "Type the amount, then press ENTER",

    processing: "Processing your transaction...",
    counting: "Counting your cash...",
    take_cash: "Please take your cash",
    wd_done: "Withdrawal successful",
    dep_done: "Deposit successful",
    new_balance: "Current balance",
    printing: "Printing receipt...",

    bal_title: "Balance Inquiry",
    available: "Available balance",

    hist_title: "Transaction History",
    hist_empty: "No transactions recorded.",
    h_type: "Type", h_amount: "Amount", h_balance: "Balance", h_time: "Time",
    t_deposit: "Deposit", t_withdraw: "Withdrawal",

    pin_old: "Enter your current PIN",
    pin_new: "Enter the new PIN",
    pin_confirm: "Re-enter the new PIN",
    pin_done: "PIN changed successfully!",

    info_title: "Account Information",
    i_number: "Account Number", i_holder: "Account Holder", i_balance: "Balance", i_status: "Status",
    st_Active: "Active", st_Blocked: "Blocked",

    bye_title: "Thank you for using EMPIRE ATM",
    bye_card: "Please take your card",
    bye_nocard: "Goodbye!",
    blocked_title: "Account Blocked",
    blocked_body: "3 wrong attempts. For your security this account is blocked.",

    err_wrong_pin: "Wrong PIN! Remaining attempts: {n}",
    err_wrong_pin_x: "Wrong account number or PIN!",
    err_blocked: "Your account has been blocked!",
    err_not_found: "Account not found!",
    err_session: "Session expired — please login again",
    err_network: "Cannot reach the server — is server.py running?",
    err_invalid_amount: "Please enter a valid number!",
    err_non_positive: "Amount must be greater than zero",
    err_insufficient: "Insufficient balance! Available: {b}",
    err_wrong_old_pin: "Old PIN is incorrect!",
    err_pin_format: "PIN must be exactly 4 digits!",
    err_same_pin: "New PIN must be different from old PIN!",
    err_pin_mismatch: "The two PINs do not match!",
    err_holder_required: "Please enter the card holder name",
    err_number_format: "Account number must be 4 to 16 digits",
    err_number_exists: "This account number already exists",
    err_empty: "Please enter a value first",
    err_unknown: "Something went wrong",

    help_msg: "Use the side buttons to choose, the keypad to type, ENTER to confirm and CANCEL to exit.",
    busy: "Finish the current session first",
    take_card_hint: "Take your card from the slot",
    take_cash_hint: "Take your cash",
    card_created: "Card issued successfully!",

    modal_title: "Issue a New Bank Card",
    f_holder: "Card holder name",
    f_number: "Account number (4–16 digits)",
    f_pin: "PIN (4 digits)",
    f_balance: "Opening balance",
    f_submit: "Issue Card",
    f_cancel: "Cancel",

    r_withdraw: "CASH WITHDRAWAL",
    r_deposit: "CASH DEPOSIT",
    r_balance: "BALANCE INQUIRY",
    currency: "EGP",
  },
  ar: {
    brand_sub: "محاكي الصراف الآلي الذكي",
    wallet_title: "محفظتي",
    wallet_hint: "اضغط على أي بطاقة لإدخالها في الماكينة",
    new_card: "+ إصدار بطاقة جديدة",
    no_cards: "لا توجد بطاقات — أصدر بطاقة جديدة!",
    in_atm: "داخل الماكينة",
    blocked_badge: "محظورة",
    k_cancel: "إلغاء", k_clear: "مسح", k_enter: "تأكيد", k_help: "مساعدة",
    p_card: "أدخل البطاقة", p_receipt: "الإيصال", p_cash: "استلم النقود",
    foot: "غطِّ لوحة المفاتيح أثناء إدخال الرقم السري",
    credits: "فريق EMPIRE — مشروع نظام الصراف الآلي · Python OOP + واجهة ويب",

    welcome_title: "مرحباً بك في",
    welcome_body: "من فضلك أدخل بطاقتك",
    welcome_sub: "اضغط على أي بطاقة من محفظتك",
    opt_no_card: "الدخول بدون بطاقة",
    opt_lang: "English",
    reading: "جاري قراءة البطاقة...",
    please_wait: "برجاء الانتظار",

    acc_title: "أدخل رقم الحساب",
    acc_hint: "استخدم لوحة الأرقام ثم اضغط تأكيد",
    pin_title: "أدخل الرقم السري",
    pin_hint: "4 أرقام — ثم اضغط تأكيد",
    card_of: "الحساب: {n}",
    verifying: "جاري التحقق...",

    opt_cancel: "إلغاء",
    opt_confirm: "تأكيد",
    opt_back: "رجوع",
    opt_main: "القائمة الرئيسية",
    opt_another: "عملية أخرى",
    opt_exit: "خروج",
    opt_receipt: "طباعة إيصال",

    menu_title: "أهلاً، {name}",
    menu_sub: "من فضلك اختر العملية",
    m_withdraw: "سحب نقدي",
    m_deposit: "إيداع نقدي",
    m_balance: "الاستعلام عن الرصيد",
    m_history: "سجل العمليات",
    m_pin: "تغيير الرقم السري",
    m_info: "معلومات الحساب",
    m_lang: "English",
    m_exit: "خروج",

    wd_title: "سحب نقدي",
    wd_sub: "اختر المبلغ",
    other_amount: "مبلغ آخر",
    wd_other: "أدخل المبلغ المراد سحبه",
    dep_title: "إيداع نقدي",
    dep_sub: "اختر أو اكتب المبلغ ثم اضغط تأكيد",
    amount_hint: "اكتب المبلغ ثم اضغط تأكيد",

    processing: "جاري تنفيذ العملية...",
    counting: "جاري عدّ النقود...",
    take_cash: "من فضلك استلم النقود",
    wd_done: "تم السحب بنجاح",
    dep_done: "تم الإيداع بنجاح",
    new_balance: "الرصيد الحالي",
    printing: "جاري طباعة الإيصال...",

    bal_title: "الاستعلام عن الرصيد",
    available: "الرصيد المتاح",

    hist_title: "سجل العمليات",
    hist_empty: "لا توجد عمليات مسجلة.",
    h_type: "النوع", h_amount: "المبلغ", h_balance: "الرصيد", h_time: "الوقت",
    t_deposit: "إيداع", t_withdraw: "سحب",

    pin_old: "أدخل الرقم السري الحالي",
    pin_new: "أدخل الرقم السري الجديد",
    pin_confirm: "أعد إدخال الرقم السري الجديد",
    pin_done: "تم تغيير الرقم السري بنجاح!",

    info_title: "معلومات الحساب",
    i_number: "رقم الحساب", i_holder: "صاحب الحساب", i_balance: "الرصيد", i_status: "الحالة",
    st_Active: "نشط", st_Blocked: "محظور",

    bye_title: "شكراً لاستخدامك EMPIRE ATM",
    bye_card: "من فضلك استلم بطاقتك",
    bye_nocard: "مع السلامة!",
    blocked_title: "تم حظر الحساب",
    blocked_body: "3 محاولات خاطئة. تم حظر الحساب حفاظاً على أمانك.",

    err_wrong_pin: "رقم سري خاطئ! المحاولات المتبقية: {n}",
    err_wrong_pin_x: "رقم الحساب أو الرقم السري خاطئ!",
    err_blocked: "تم حظر حسابك!",
    err_not_found: "الحساب غير موجود!",
    err_session: "انتهت الجلسة — سجّل الدخول مرة أخرى",
    err_network: "تعذّر الاتصال بالسيرفر — هل server.py شغّال؟",
    err_invalid_amount: "من فضلك أدخل رقماً صحيحاً!",
    err_non_positive: "المبلغ يجب أن يكون أكبر من صفر",
    err_insufficient: "الرصيد غير كافٍ! المتاح: {b}",
    err_wrong_old_pin: "الرقم السري القديم غير صحيح!",
    err_pin_format: "الرقم السري يجب أن يكون 4 أرقام بالضبط!",
    err_same_pin: "الرقم السري الجديد يجب أن يختلف عن القديم!",
    err_pin_mismatch: "الرقمان غير متطابقين!",
    err_holder_required: "من فضلك أدخل اسم صاحب البطاقة",
    err_number_format: "رقم الحساب يجب أن يكون من 4 إلى 16 رقم",
    err_number_exists: "رقم الحساب ده موجود بالفعل",
    err_empty: "من فضلك أدخل قيمة أولاً",
    err_unknown: "حدث خطأ ما",

    help_msg: "استخدم الأزرار الجانبية للاختيار، ولوحة الأرقام للكتابة، وتأكيد للموافقة، وإلغاء للخروج.",
    busy: "أنهِ الجلسة الحالية أولاً",
    take_card_hint: "استلم بطاقتك من الفتحة",
    take_cash_hint: "استلم النقود",
    card_created: "تم إصدار البطاقة بنجاح!",

    modal_title: "إصدار بطاقة بنكية جديدة",
    f_holder: "اسم صاحب البطاقة",
    f_number: "رقم الحساب (4–16 رقم)",
    f_pin: "الرقم السري (4 أرقام)",
    f_balance: "الرصيد الافتتاحي",
    f_submit: "إصدار البطاقة",
    f_cancel: "إلغاء",

    r_withdraw: "CASH WITHDRAWAL",
    r_deposit: "CASH DEPOSIT",
    r_balance: "BALANCE INQUIRY",
    currency: "ج.م",
  },
};

let lang = localStorage.getItem("empire_atm_lang") || "ar";

function t(key, vars = {}) {
  let s = I18N[lang][key] ?? I18N.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}
const money = (n) => Number(n).toLocaleString("en-US");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- API ---------- */
async function api(path, body = {}) {
  let res;
  try {
    res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw { error: "network" };
  }
  const data = await res.json().catch(() => ({ error: "unknown" }));
  if (!res.ok) throw data;
  return data;
}

function errText(e) {
  if (!e || !e.error) return t("err_unknown");
  if (e.error === "wrong_pin") return e.remaining != null ? t("err_wrong_pin", { n: e.remaining }) : t("err_wrong_pin_x");
  if (e.error === "insufficient") return t("err_insufficient", { b: `${money(e.balance)} ${t("currency")}` });
  return t("err_" + e.error);
}

/* ---------- Sounds ---------- */
let audioCtx;
function beep(freq = 880, dur = 0.07, type = "square", vol = 0.05) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.value = vol;
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch { /* no audio */ }
}
const sOk = () => { beep(880, .09, "sine", .08); setTimeout(() => beep(1320, .14, "sine", .08), 100); };
const sErr = () => { beep(220, .18, "sawtooth", .05); setTimeout(() => beep(180, .22, "sawtooth", .05), 180); };
function sMotor(ms = 1200) {
  const n = Math.floor(ms / 60);
  for (let i = 0; i < n; i++) setTimeout(() => beep(90 + Math.random() * 40, .05, "sawtooth", .02), i * 60);
}

/* ---------- State ---------- */
const S = {
  screen: "welcome",
  params: {},
  def: null,
  buffer: "",
  msg: null,
  msgType: "error",
  busy: false,
  token: null,
  holder: "",
  account: null,     // account number in use
  cardIn: false,     // physical card inside the machine?
  cards: [],
  pins: {},
};

/* ---------- Card HTML ---------- */
const THEMES = ["sapphire", "gold", "onyx", "emerald", "royal", "ruby"];
function themeFor(number) {
  let h = 0;
  for (const ch of String(number)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return THEMES[h % THEMES.length];
}
function fmtNumber(n) {
  n = String(n || "");
  if (!n) return "•••• •••• •••• ••••";
  return n.replace(/(\d{4})(?=\d)/g, "$1 ");
}
function cardHTML(c, extra = "") {
  const blocked = c.status === "Blocked";
  return `
  <div class="bank-card theme-${themeFor(c.number)} ${blocked ? "is-blocked" : ""} ${extra}" data-number="${esc(c.number)}">
    ${blocked ? `<div class="bc-badge">${t("blocked_badge")}</div>` : ""}
    <div class="bc-top">
      <div class="bc-bank">EMPIRE BANK<small>DEBIT · PLATINUM</small></div>
      <div class="bc-nfc">)))</div>
    </div>
    <div class="bc-chip"></div>
    <div class="bc-number">${esc(fmtNumber(c.number))}</div>
    <div class="bc-bottom">
      <div>
        <div class="bc-label">Card Holder</div>
        <div class="bc-holder">${esc(c.holder || "YOUR NAME")}</div>
      </div>
      <div>
        <div class="bc-label">Valid Thru</div>
        <div class="bc-exp">12/30</div>
      </div>
      <div class="bc-brand">EMPIRE</div>
    </div>
  </div>`;
}

/* ---------- Wallet ---------- */
async function loadCards() {
  try {
    const res = await fetch("/api/cards");
    S.cards = (await res.json()).cards;
  } catch {
    S.cards = [];
    toast(t("err_network"));
  }
  renderWallet();
}

function renderWallet() {
  const box = $("#cards");
  if (!S.cards.length) {
    box.innerHTML = `<p class="empty">${t("no_cards")}</p>`;
    return;
  }
  box.innerHTML = S.cards
    .map((c) => {
      const inside = S.cardIn && S.account === c.number;
      return cardHTML(c, inside ? "in-atm" : "").replace(
        '<div class="bc-top">',
        `${inside ? `<div class="bc-badge inside">${t("in_atm")}</div>` : ""}<div class="bc-top">`
      );
    })
    .join("");
  $$("#cards .bank-card").forEach((el) => el.addEventListener("click", () => insertCard(el.dataset.number, el)));
}

/* ---------- Card insert / eject ---------- */
async function insertCard(number, el) {
  if (S.busy || S.screen !== "welcome") {
    toast(t("busy"));
    sErr();
    return;
  }
  const card = S.cards.find((c) => c.number === number);
  if (!card) return;
  S.busy = true;
  S.account = number;
  S.cardIn = true;

  // 1) fly from wallet to the card slot
  const from = el.getBoundingClientRect();
  const slot = $("#cardPort .slot").getBoundingClientRect();
  const clone = el.cloneNode(true);
  clone.classList.add("fly-card");
  Object.assign(clone.style, { left: from.left + "px", top: from.top + "px", width: from.width + "px", height: from.height + "px", margin: 0 });
  document.body.appendChild(clone);
  el.classList.add("in-atm");
  const scale = 150 / from.width;
  const dx = slot.left + slot.width / 2 - (from.left + from.width / 2);
  const dy = slot.bottom + 40 - (from.top + from.height / 2);
  requestAnimationFrame(() => {
    clone.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
  });
  await sleep(720);
  clone.remove();

  // 2) slide into the slot
  const sc = $("#slotCard");
  sc.innerHTML = cardHTML(card);
  sc.className = "slot-card inserting";
  sMotor(1100);
  await sleep(1150);
  sc.className = "slot-card";
  sc.innerHTML = "";
  $("#cardLed").classList.remove("on");
  renderWallet();

  show("reading");
  await sleep(1300);
  S.busy = false;
  show("pin");
}

async function ejectCard() {
  if (!S.cardIn) return;
  const card = S.cards.find((c) => c.number === S.account) || { number: S.account, holder: "" };
  const sc = $("#slotCard");
  sc.innerHTML = cardHTML(card);
  sc.className = "slot-card ejecting";
  $("#cardLed").classList.add("on");
  sMotor(900);
  toast(t("take_card_hint"));
  await new Promise((resolve) => {
    const done = () => { clearTimeout(timer); sc.removeEventListener("click", done); resolve(); };
    const timer = setTimeout(done, 6000);
    sc.addEventListener("click", done);
  });
  sc.className = "slot-card taking";
  await sleep(500);
  sc.className = "slot-card";
  sc.innerHTML = "";
  S.cardIn = false;
  $("#cardLed").classList.remove("on");
}

/* ---------- Cash ---------- */
function billsHTML(amount) {
  return `
    <div class="bill b3"><span>EMPIRE</span>${money(amount)}</div>
    <div class="bill b2"><span>EMPIRE</span>${money(amount)}</div>
    <div class="bill"><span>EMPIRE BANK</span>${money(amount)}</div>`;
}
async function dispenseCash(amount) {
  const b = $("#bills");
  b.innerHTML = billsHTML(amount);
  b.className = "bills dispense";
  $("#cashLed").classList.add("on");
  sMotor(1400);
  await new Promise((resolve) => {
    const done = () => { clearTimeout(timer); b.removeEventListener("click", done); resolve(); };
    const timer = setTimeout(done, 7000);
    b.addEventListener("click", done);
  });
  b.className = "bills taken";
  $("#cashLed").classList.remove("on");
  await sleep(500);
  b.className = "bills";
  b.innerHTML = "";
}
async function feedCash(amount) {
  const b = $("#bills");
  b.innerHTML = billsHTML(amount);
  b.className = "bills feed";
  $("#cashLed").classList.add("on");
  sMotor(1400);
  await sleep(1450);
  $("#cashLed").classList.remove("on");
  b.className = "bills";
  b.innerHTML = "";
}

/* ---------- Receipt ---------- */
function printReceipt(r) {
  const p = $("#paper");
  const now = new Date();
  const masked = "****" + String(S.account).slice(-4);
  p.innerHTML = `
    <div class="p-head">EMPIRE BANK<br>ATM #0247</div>
    <div class="p-row"><span>${now.toLocaleDateString("en-GB")}</span><span>${now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span></div>
    <div class="p-row"><span>ACCOUNT</span><span>${masked}</span></div>
    <div class="p-row"><b>${I18N.en["r_" + r.type]}</b></div>
    ${r.amount != null ? `<div class="p-row"><span>AMOUNT</span><span>${money(r.amount)}</span></div>` : ""}
    <div class="p-row"><span>BALANCE</span><span>${money(r.balance)}</span></div>
    <div class="p-foot">THANK YOU · EMPIRE TEAM</div>`;
  p.className = "paper printing";
  $("#receiptLed").classList.add("on");
  for (let i = 0; i < 14; i++) setTimeout(() => beep(1600 + (i % 2) * 200, .03, "square", .02), i * 150);
  setTimeout(() => { p.className = "paper out"; $("#receiptLed").classList.remove("on"); }, 2250);
}
function tearReceipt() {
  const p = $("#paper");
  if (!p.classList.contains("out") && !p.classList.contains("printing")) return;
  p.className = "paper tear";
  setTimeout(() => { p.className = "paper"; p.innerHTML = ""; }, 500);
}

/* ---------- Screens ---------- */
const opt = (label, action, cls = "") => ({ label, action, cls });

const SCREENS = {
  welcome: () => ({
    tall: true,
    body: `
      <div class="scr-sub">${t("welcome_title")}</div>
      <div class="welcome-logo">EMPIRE ATM</div>
      <div class="insert-anim"><div class="mini-slot"></div><div class="mini-card"></div></div>`,
    title: t("welcome_body"),
    titleAfter: true,
    sub: t("welcome_sub"),
    opts: {
      L3: opt(t("opt_lang"), toggleLang),
      R3: opt(t("opt_no_card"), () => show("account"), "accent"),
    },
    onEnter: null,
  }),

  reading: () => ({
    full: true,
    body: `<div class="spinner"></div>`,
    title: t("reading"),
    sub: t("please_wait"),
  }),

  processing: (p) => ({
    full: true,
    body: `<div class="spinner"></div>`,
    title: p.text || t("processing"),
    sub: t("please_wait"),
  }),

  account: () => ({
    title: t("acc_title"),
    sub: t("acc_hint"),
    input: { kind: "text", max: 16 },
    opts: {
      R2: opt(t("opt_confirm"), submit, "accent"),
      R3: opt(t("opt_cancel"), () => show("welcome"), "danger"),
    },
    onEnter: (v) => {
      if (!v) return setMsg(t("err_empty"));
      S.account = v;
      show("pin");
    },
    onCancel: () => show("welcome"),
  }),

  pin: () => ({
    title: t("pin_title"),
    sub: `${t("pin_hint")} · ${t("card_of", { n: S.account })}`,
    input: { kind: "pin", max: 4 },
    opts: {
      R2: opt(t("opt_confirm"), submit, "accent"),
      R3: opt(t("opt_cancel"), endSession, "danger"),
    },
    onEnter: doLogin,
    onCancel: endSession,
  }),

  blocked: () => ({
    full: true,
    body: `<div class="check bad">!</div>`,
    title: t("blocked_title"),
    sub: t("blocked_body"),
  }),

  menu: () => ({
    title: t("menu_title", { name: S.holder }),
    sub: t("menu_sub"),
    opts: {
      L0: opt(t("m_withdraw"), () => show("withdraw")),
      L1: opt(t("m_deposit"), () => show("deposit")),
      L2: opt(t("m_balance"), doBalance),
      L3: opt(t("m_history"), doHistory),
      R0: opt(t("m_pin"), () => { S.pins = {}; show("pinOld"); }),
      R1: opt(t("m_info"), doInfo),
      R2: opt(t("m_lang"), toggleLang),
      R3: opt(t("m_exit"), endSession, "danger"),
    },
    onCancel: endSession,
  }),

  withdraw: () => ({
    title: t("wd_title"),
    sub: t("wd_sub"),
    opts: {
      L0: opt(`100 ${t("currency")}`, () => doWithdraw(100)),
      L1: opt(`200 ${t("currency")}`, () => doWithdraw(200)),
      L2: opt(`500 ${t("currency")}`, () => doWithdraw(500)),
      L3: opt(`1,000 ${t("currency")}`, () => doWithdraw(1000)),
      R0: opt(`2,000 ${t("currency")}`, () => doWithdraw(2000)),
      R1: opt(`5,000 ${t("currency")}`, () => doWithdraw(5000)),
      R2: opt(t("other_amount"), () => show("withdrawOther"), "accent"),
      R3: opt(t("opt_back"), () => show("menu"), "danger"),
    },
    onCancel: () => show("menu"),
  }),

  withdrawOther: () => ({
    title: t("wd_other"),
    sub: t("amount_hint"),
    input: { kind: "amount", max: 7 },
    opts: {
      R2: opt(t("opt_confirm"), submit, "accent"),
      R3: opt(t("opt_back"), () => show("withdraw"), "danger"),
    },
    onEnter: (v) => (v ? doWithdraw(v) : setMsg(t("err_empty"))),
    onCancel: () => show("withdraw"),
  }),

  deposit: () => ({
    title: t("dep_title"),
    sub: t("dep_sub"),
    input: { kind: "amount", max: 7 },
    opts: {
      L0: opt(`100 ${t("currency")}`, () => doDeposit(100)),
      L1: opt(`500 ${t("currency")}`, () => doDeposit(500)),
      L2: opt(`1,000 ${t("currency")}`, () => doDeposit(1000)),
      R2: opt(t("opt_confirm"), submit, "accent"),
      R3: opt(t("opt_back"), () => show("menu"), "danger"),
    },
    onEnter: (v) => (v ? doDeposit(v) : setMsg(t("err_empty"))),
    onCancel: () => show("menu"),
  }),

  result: (p) => {
    let title = p.title || "", sub = p.sub || "", extra = "";
    const cur = t("currency");
    if (p.kind === "withdraw") {
      title = t("take_cash");
      sub = `${t("wd_done")} · ${t("new_balance")}: ${money(p.balance)} ${cur}`;
      extra = `<div class="big-amount">-${money(p.amount)}<small>${cur}</small></div>`;
    } else if (p.kind === "deposit") {
      title = t("dep_done");
      sub = `${t("new_balance")}: ${money(p.balance)} ${cur}`;
      extra = `<div class="big-amount">+${money(p.amount)}<small>${cur}</small></div>`;
    } else if (p.kind === "pin") {
      title = t("pin_done");
    } else if (p.err) {
      title = errText(p.err);
    }
    return {
      body: `<div class="check ${p.ok ? "" : "bad"}">${p.ok ? "✓" : "✕"}</div>`,
      title, sub, extra,
      opts: {
        ...(p.receipt && !p.printed ? { L3: opt(t("opt_receipt"), () => { printReceipt(p.receipt); p.printed = true; render(); }) } : {}),
        R2: opt(t("opt_another"), () => show("menu"), "accent"),
        R3: opt(t("opt_exit"), endSession, "danger"),
      },
      onEnter: () => show("menu"),
      onCancel: endSession,
    };
  },

  balance: (p) => ({
    title: t("bal_title"),
    sub: t("available"),
    extra: `<div class="big-amount">${money(p.balance)}<small>${t("currency")}</small></div>`,
    opts: {
      ...(!p.printed ? { L3: opt(t("opt_receipt"), () => { printReceipt({ type: "balance", balance: p.balance }); p.printed = true; render(); }) } : {}),
      R2: opt(t("opt_another"), () => show("menu"), "accent"),
      R3: opt(t("opt_exit"), endSession, "danger"),
    },
    onEnter: () => show("menu"),
    onCancel: endSession,
  }),

  history: (p) => ({
    tall: true,
    title: t("hist_title"),
    extra: p.rows.length
      ? `<div class="hist"><table>
          <tr><th>${t("h_type")}</th><th>${t("h_amount")}</th><th>${t("h_balance")}</th><th>${t("h_time")}</th></tr>
          ${p.rows.slice().reverse().map((r) => `
            <tr>
              <td class="${r.type === "deposit" ? "dep" : "wd"}">${r.type === "deposit" ? "⬇ " + t("t_deposit") : "⬆ " + t("t_withdraw")}</td>
              <td class="num ${r.type === "deposit" ? "dep" : "wd"}">${r.type === "deposit" ? "+" : "-"}${money(r.amount)}</td>
              <td class="num">${money(r.balance)}</td>
              <td class="num">${esc(r.time || "—")}</td>
            </tr>`).join("")}
        </table></div>`
      : `<div class="empty">📭 ${t("hist_empty")}</div>`,
    opts: { R3: opt(t("opt_back"), () => show("menu"), "danger") },
    onEnter: () => show("menu"),
    onCancel: () => show("menu"),
  }),

  info: (p) => ({
    tall: true,
    title: t("info_title"),
    extra: `<div class="info-grid">
      <div class="info-row"><span>${t("i_number")}</span><b>${esc(p.number)}</b></div>
      <div class="info-row"><span>${t("i_holder")}</span><b>${esc(p.holder)}</b></div>
      <div class="info-row"><span>${t("i_balance")}</span><b>${money(p.balance)} ${t("currency")}</b></div>
      <div class="info-row"><span>${t("i_status")}</span><b class="st-${p.status.toLowerCase()}">${t("st_" + p.status)}</b></div>
    </div>`,
    opts: { R3: opt(t("opt_back"), () => show("menu"), "danger") },
    onEnter: () => show("menu"),
    onCancel: () => show("menu"),
  }),

  pinOld: () => pinStep("pin_old", (v) => { S.pins.old = v; show("pinNew"); }),
  pinNew: () => pinStep("pin_new", (v) => { S.pins.new = v; show("pinConfirm"); }),
  pinConfirm: () => pinStep("pin_confirm", doChangePin),

  bye: (p) => ({
    full: true,
    body: `<div class="scr-icon">${p.card ? "💳" : "👋"}</div>`,
    title: t("bye_title"),
    sub: p.card ? t("bye_card") : t("bye_nocard"),
  }),
};

function pinStep(titleKey, next) {
  return {
    title: t(titleKey),
    sub: t("pin_hint"),
    input: { kind: "pin", max: 4 },
    opts: {
      R2: opt(t("opt_confirm"), submit, "accent"),
      R3: opt(t("opt_cancel"), () => show("menu"), "danger"),
    },
    onEnter: (v) => {
      if (v.length !== 4) return setMsg(t("err_pin_format"));
      next(v);
    },
    onCancel: () => show("menu"),
  };
}

/* ---------- Rendering ---------- */
function show(name, params = {}, msg = null, msgType = "error") {
  S.screen = name;
  S.params = params;
  S.buffer = "";
  S.msg = msg;
  S.msgType = msgType;
  render();
}

function render() {
  const def = SCREENS[S.screen](S.params);
  S.def = def;
  const screen = $("#screen");
  screen.classList.toggle("rtl", lang === "ar");
  const c = $("#scrContent");
  c.className = "scr-content" + (def.tall ? " tall" : "") + (def.full ? " full" : "");

  let html = "";
  if (def.titleAfter) {
    html += def.body || "";
    html += `<div class="scr-title">${esc(def.title)}</div>`;
    if (def.sub) html += `<div class="scr-sub">${esc(def.sub)}</div>`;
  } else {
    html += def.full ? def.body || "" : "";
    html += `<div class="scr-title">${esc(def.title)}</div>`;
    if (def.sub) html += `<div class="scr-sub">${esc(def.sub)}</div>`;
    if (!def.full) html += def.body ? `<div>${def.body}</div>` : "";
  }
  if (def.input) html += `<div class="scr-input" id="scrInput"></div>`;
  if (def.extra) html += def.extra;
  html += `<div id="scrMsg"></div>`;
  c.innerHTML = html;
  // restart entry animation
  c.style.animation = "none"; void c.offsetWidth; c.style.animation = "";

  if (def.input) renderInput();
  renderMsg();
  renderLabels();
}

function renderLabels() {
  const box = $("#scrLabels");
  const opts = S.def.opts || {};
  box.innerHTML = Object.entries(opts)
    .filter(([, o]) => o)
    .map(([k, o], i) => {
      const side = k[0];
      const row = k[1];
      const arr = side === "L" ? "◀" : "▶";
      return `<div class="lbl ${side} ${o.cls}" data-row="${row}" data-k="${k}" style="animation-delay:${i * 35}ms">
        <span class="arr">${arr}</span><span class="txt">${esc(o.label)}</span></div>`;
    })
    .join("");
  $$("#scrLabels .lbl").forEach((el) => el.addEventListener("click", () => pressSoft(el.dataset.k)));
}

function renderInput() {
  const el = $("#scrInput");
  if (!el) return;
  const { kind } = S.def.input;
  if (kind === "pin") {
    const max = S.def.input.max;
    el.innerHTML = `<div class="pin-dots">${Array.from({ length: max }, (_, i) => `<i class="${i < S.buffer.length ? "on" : ""}"></i>`).join("")}</div>`;
  } else if (kind === "amount") {
    el.innerHTML = `${S.buffer ? money(S.buffer) : ""}<span class="cursor"></span><span class="unit">${t("currency")}</span>`;
  } else {
    el.innerHTML = `${esc(S.buffer)}<span class="cursor"></span>`;
  }
}

function renderMsg() {
  const m = $("#scrMsg");
  if (!m) return;
  m.innerHTML = S.msg ? `<div class="scr-msg ${S.msgType}">${esc(S.msg)}</div>` : "";
}

function setMsg(text, type = "error") {
  S.msg = text;
  S.msgType = type;
  if (type === "error") sErr();
  renderMsg();
}

/* ---------- Input handling ---------- */
function pressSoft(k) {
  if (S.busy) return;
  const o = S.def?.opts?.[k];
  const btn = $(`.sk[data-k="${k}"]`);
  btn?.classList.add("pressed");
  setTimeout(() => btn?.classList.remove("pressed"), 120);
  if (!o) return;
  beep(1000, .06);
  const lbl = $(`.lbl[data-k="${k}"]`);
  lbl?.classList.add("flash");
  setTimeout(() => o.action(), 110);
}

function pressKey(key) {
  const el = $(`.key[data-key="${key}"]`);
  el?.classList.add("pressed");
  setTimeout(() => el?.classList.remove("pressed"), 110);
  if (S.busy) return;
  beep(key === "enter" ? 1200 : key === "cancel" ? 400 : 900, .06);

  const def = S.def;
  if (/^\d+$/.test(key)) {
    if (!def.input) return;
    const add = key;
    if (def.input.kind === "amount" && !S.buffer && add.startsWith("0")) return;
    if ((S.buffer + add).length > def.input.max) return;
    S.buffer += add;
    S.msg = null;
    renderInput(); renderMsg();
  } else if (key === "back") {
    S.buffer = S.buffer.slice(0, -1);
    renderInput();
  } else if (key === "clear") {
    S.buffer = "";
    S.msg = null;
    renderInput(); renderMsg();
  } else if (key === "enter") {
    submit();
  } else if (key === "cancel") {
    if (def.onCancel) def.onCancel();
  } else if (key === "help") {
    toast(t("help_msg"));
  }
}

function submit() {
  const def = S.def;
  if (S.busy || !def.onEnter) return;
  def.onEnter(S.buffer);
}

/* ---------- Actions (call the Python backend) ---------- */
async function guarded(fn) {
  S.busy = true;
  try {
    await fn();
  } catch (e) {
    if (e && e.error === "session") {
      S.token = null;
      S.busy = false;
      toast(t("err_session"));
      return endSession();
    }
    S.busy = false;
    show("result", { ok: false, err: e });
    sErr();
    return;
  }
  S.busy = false;
}

async function doLogin(pin) {
  if (pin.length !== 4) return setMsg(t("err_pin_format"));
  S.busy = true;
  show("processing", { text: t("verifying") });
  await sleep(900);
  try {
    const res = await api("/api/login", { number: S.account, pin });
    S.token = res.token;
    S.holder = res.holder;
    S.busy = false;
    sOk();
    show("menu");
  } catch (e) {
    S.busy = false;
    loadCards();
    if (e.error === "blocked") {
      sErr();
      show("blocked");
      S.busy = true;
      await sleep(3200);
      S.busy = false;
      return endSession();
    }
    if (e.error === "not_found" && !S.cardIn) {
      show("account", {}, errText(e));
      sErr();
      return;
    }
    show("pin", {}, errText(e));
    sErr();
  }
}

function doWithdraw(amount) {
  return guarded(async () => {
    show("processing", { text: t("processing") });
    await sleep(900);
    const res = await api("/api/withdraw", { token: S.token, amount: String(amount) });
    show("processing", { text: t("counting") });
    await sleep(500);
    show("result", {
      ok: true, kind: "withdraw", amount: res.amount, balance: res.balance,
      receipt: { type: "withdraw", amount: res.amount, balance: res.balance },
    });
    sOk();
    S.busy = true;
    await dispenseCash(res.amount);
  });
}

function doDeposit(amount) {
  return guarded(async () => {
    show("processing", { text: t("counting") });
    const n = Number(amount);
    if (Number.isInteger(n) && n > 0) await feedCash(n);
    const res = await api("/api/deposit", { token: S.token, amount: String(amount) });
    show("result", {
      ok: true, kind: "deposit", amount: res.amount, balance: res.balance,
      receipt: { type: "deposit", amount: res.amount, balance: res.balance },
    });
    sOk();
  });
}

function doBalance() {
  return guarded(async () => {
    show("processing", { text: t("processing") });
    await sleep(700);
    const res = await api("/api/balance", { token: S.token });
    show("balance", { balance: res.balance });
  });
}

function doHistory() {
  return guarded(async () => {
    show("processing", { text: t("processing") });
    await sleep(600);
    const res = await api("/api/history", { token: S.token });
    show("history", { rows: res.history });
  });
}

function doInfo() {
  return guarded(async () => {
    const res = await api("/api/info", { token: S.token });
    show("info", res);
  });
}

async function doChangePin(confirm) {
  if (confirm !== S.pins.new) {
    S.pins = {};
    show("pinOld", {}, t("err_pin_mismatch"));
    sErr();
    return;
  }
  S.busy = true;
  show("processing", { text: t("processing") });
  await sleep(800);
  try {
    await api("/api/change_pin", { token: S.token, old: S.pins.old, new: S.pins.new });
    S.busy = false;
    show("result", { ok: true, kind: "pin" });
    sOk();
  } catch (e) {
    S.busy = false;
    if (e.error === "session") return endSession();
    S.pins = {};
    show("pinOld", {}, errText(e));
    sErr();
  }
}

async function endSession() {
  if (S.token) {
    api("/api/logout", { token: S.token }).catch(() => {});
  }
  S.token = null;
  S.holder = "";
  S.busy = true;
  const hadCard = S.cardIn;
  show("bye", { card: hadCard });
  if (hadCard) {
    await sleep(700);
    await ejectCard();
  } else {
    await sleep(2200);
  }
  tearReceipt();
  S.account = null;
  S.busy = false;
  await loadCards();
  show("welcome");
  $("#cardLed").classList.add("on");
}

/* ---------- Language ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  localStorage.setItem("empire_atm_lang", lang);
  renderWallet();
  if (S.def) {
    const buf = S.buffer;
    const msg = S.msg;
    render();
    S.buffer = buf;
    S.msg = msg;
    renderInput();
    renderMsg();
  }
  updatePreview();
}
function setLang(l) { lang = l; applyLang(); }
function toggleLang() { setLang(lang === "ar" ? "en" : "ar"); }

/* ---------- Toast ---------- */
let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------- New card modal ---------- */
const form = $("#cardForm");
function updatePreview() {
  if (!form) return;
  const d = Object.fromEntries(new FormData(form));
  $("#cardPreview").innerHTML = cardHTML({ number: d.number || "", holder: d.holder || "", status: "Active" });
}
function openModal() {
  if (S.busy) return;
  form.reset();
  form.balance.value = "1000";
  $("#formError").textContent = "";
  $("#modal").hidden = false;
  updatePreview();
  setTimeout(() => form.holder.focus(), 50);
}
function closeModal() { $("#modal").hidden = true; }

form.addEventListener("input", (e) => {
  if (["number", "pin", "balance"].includes(e.target.name)) {
    e.target.value = e.target.value.replace(/\D/g, "");
  }
  $("#formError").textContent = "";
  updatePreview();
});
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  try {
    await api("/api/cards/create", { holder: d.holder, number: d.number, pin: d.pin, balance: d.balance || "0" });
    closeModal();
    sOk();
    toast(t("card_created"));
    await loadCards();
    const el = $(`#cards .bank-card[data-number="${CSS.escape(d.number)}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (err) {
    $("#formError").textContent = errText(err);
    sErr();
  }
});
$("#newCardBtn").addEventListener("click", openModal);
$("#modalClose").addEventListener("click", closeModal);
$("#modalCancel").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });

/* ---------- Wiring ---------- */
$$(".sk").forEach((b) => b.addEventListener("click", () => pressSoft(b.dataset.k)));
$$(".key").forEach((b) => b.addEventListener("click", () => pressKey(b.dataset.key)));
$$(".lang-switch button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
$("#paper").addEventListener("click", tearReceipt);

document.addEventListener("keydown", (e) => {
  if (!$("#modal").hidden) {
    if (e.key === "Escape") closeModal();
    return;
  }
  if (/^\d$/.test(e.key)) pressKey(e.key);
  else if (e.key === "Enter") { e.preventDefault(); pressKey("enter"); }
  else if (e.key === "Backspace") pressKey("back");
  else if (e.key === "Delete") pressKey("clear");
  else if (e.key === "Escape") pressKey("cancel");
});

function tick() {
  const d = new Date();
  $("#clock").textContent = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
setInterval(tick, 1000);
tick();

/* ---------- Start ---------- */
applyLang();
show("welcome");
$("#cardLed").classList.add("on");
loadCards();
