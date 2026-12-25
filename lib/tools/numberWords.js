// Number words for rupee amounts: the Indian system (lakh, crore) in English
// and Hindi, and the international system (million, billion) in English.
// Pure functions, no browser APIs: shared by the amount-in-words tool and the
// document maker, and safe to import anywhere.

const EN_ONES = [
  "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
  "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
  "Seventeen", "Eighteen", "Nineteen",
];
const EN_TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

// Hindi has an irregular word for every number from 0 to 99, so it is a table,
// not a rule.
const HI_0_99 = [
  "शून्य", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ",
  "दस", "ग्यारह", "बारह", "तेरह", "चौदह", "पंद्रह", "सोलह", "सत्रह", "अठारह", "उन्नीस",
  "बीस", "इक्कीस", "बाईस", "तेईस", "चौबीस", "पच्चीस", "छब्बीस", "सत्ताईस", "अट्ठाईस", "उनतीस",
  "तीस", "इकतीस", "बत्तीस", "तैंतीस", "चौंतीस", "पैंतीस", "छत्तीस", "सैंतीस", "अड़तीस", "उनतालीस",
  "चालीस", "इकतालीस", "बयालीस", "तैंतालीस", "चौवालीस", "पैंतालीस", "छियालीस", "सैंतालीस", "अड़तालीस", "उनचास",
  "पचास", "इक्यावन", "बावन", "तिरपन", "चौवन", "पचपन", "छप्पन", "सत्तावन", "अट्ठावन", "उनसठ",
  "साठ", "इकसठ", "बासठ", "तिरसठ", "चौंसठ", "पैंसठ", "छियासठ", "सड़सठ", "अड़सठ", "उनहत्तर",
  "सत्तर", "इकहत्तर", "बहत्तर", "तिहत्तर", "चौहत्तर", "पचहत्तर", "छिहत्तर", "सतहत्तर", "अठहत्तर", "उन्यासी",
  "अस्सी", "इक्यासी", "बयासी", "तिरासी", "चौरासी", "पचासी", "छियासी", "सत्तासी", "अट्ठासी", "नवासी",
  "नब्बे", "इक्यानबे", "बानबे", "तिरानबे", "चौरानबे", "पंचानबे", "छियानबे", "सत्तानबे", "अट्ठानबे", "निन्यानबे",
];

const SCALES = {
  en: { hundred: "Hundred", thousand: "Thousand", lakh: "Lakh", crore: "Crore", zero: "Zero" },
  hi: { hundred: "सौ", thousand: "हज़ार", lakh: "लाख", crore: "करोड़", zero: "शून्य" },
};

function below100(n, lang) {
  if (lang === "hi") return HI_0_99[n];
  if (n < 20) return EN_ONES[n];
  const t = EN_TENS[Math.floor(n / 10)];
  const o = EN_ONES[n % 10];
  return o ? `${t}-${o}` : t;
}

function below1000(n, lang) {
  const s = SCALES[lang];
  const parts = [];
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (h) parts.push(`${below100(h, lang)} ${s.hundred}`);
  if (r) parts.push(below100(r, lang));
  return parts.join(" ");
}

/**
 * Words for a non-negative whole number in the Indian system:
 * 12,34,56,789 -> "Twelve Crore Thirty-Four Lakh Fifty-Six Thousand Seven
 * Hundred Eighty-Nine". Crore counts past 99 recurse ("One Hundred Crore").
 */
export function wholeToWords(n, lang = "en") {
  const s = SCALES[lang];
  if (!Number.isFinite(n) || n < 0) return "";
  n = Math.floor(n);
  if (n === 0) return s.zero;
  const parts = [];
  const crore = Math.floor(n / 1e7);
  n %= 1e7;
  const lakh = Math.floor(n / 1e5);
  n %= 1e5;
  const thousand = Math.floor(n / 1e3);
  n %= 1e3;
  if (crore) parts.push(`${wholeToWords(crore, lang)} ${s.crore}`);
  if (lakh) parts.push(`${below100(lakh, lang)} ${s.lakh}`);
  if (thousand) parts.push(`${below100(thousand, lang)} ${s.thousand}`);
  if (n) parts.push(below1000(n, lang));
  return parts.join(" ");
}

const INTL_SCALES = ["", "Thousand", "Million", "Billion", "Trillion", "Quadrillion"];

/**
 * Words for a non-negative whole number in the international system, in
 * groups of three: 1,234,567 -> "One Million Two Hundred Thirty-Four
 * Thousand Five Hundred Sixty-Seven".
 */
export function wholeToWordsIntl(n) {
  if (!Number.isFinite(n) || n < 0) return "";
  n = Math.floor(n);
  if (n === 0) return "Zero";
  const parts = [];
  for (let i = 0; n > 0 && i < INTL_SCALES.length; i++) {
    const group = n % 1000;
    n = Math.floor(n / 1000);
    if (group) parts.unshift(INTL_SCALES[i] ? `${below1000(group, "en")} ${INTL_SCALES[i]}` : below1000(group, "en"));
  }
  return parts.join(" ");
}

/**
 * Parses what a person types ("1,25,000.5", "₹ 4500", "12 345") into rupees
 * and paise. Returns null for anything that isn't a usable amount.
 */
export function parseAmount(input) {
  const cleaned = String(input ?? "").replace(/[₹,\s]/g, "").replace(/^rs\.?/i, "");
  if (!/^\d+(\.\d*)?$/.test(cleaned)) return null;
  const [r, p = ""] = cleaned.split(".");
  const rupees = Number(r);
  // Paise are the first two decimals, rounded on the third.
  const paise = Math.round(Number(`0.${p || "0"}`) * 100);
  if (!Number.isSafeInteger(rupees) || rupees > 9_99_99_99_99_999) return null;
  return paise === 100 ? { rupees: rupees + 1, paise: 0 } : { rupees, paise };
}

/**
 * The amount written out the way it goes on a cheque or an invoice.
 * lang "en":   "Rupees Twelve Lakh Fifty Thousand and Fifty Paise Only"
 * lang "intl": "Rupees One Million Two Hundred Fifty Thousand and Fifty Paise Only"
 * lang "hi":   "बारह लाख पचास हज़ार रुपये और पचास पैसे मात्र"
 */
export function amountToWords(input, { lang = "en" } = {}) {
  const a = typeof input === "object" && input ? input : parseAmount(input);
  if (!a) return "";
  const { rupees, paise } = a;
  if (lang === "hi") {
    const r = `${wholeToWords(rupees, "hi")} रुपये`;
    return paise ? `${r} और ${wholeToWords(paise, "hi")} पैसे मात्र` : `${r} मात्र`;
  }
  const r = `Rupees ${lang === "intl" ? wholeToWordsIntl(rupees) : wholeToWords(rupees, "en")}`;
  return paise ? `${r} and ${wholeToWords(paise, "en")} Paise Only` : `${r} Only`;
}

/** 1234567.5 -> "12,34,567.50" */
export function formatINR(n, { decimals = 2 } = {}) {
  if (!Number.isFinite(n)) return "";
  return n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
