"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { amountToWords, formatINR } from "@/lib/tools/numberWords";
import { downloadBlob, printOnly, trackTool } from "@/lib/tools/browser";
import { Field, ScaledPaper, num, prettyDate, todayISO, wordBlob } from "@/components/tools/paper";

// One receipt engine, five pages. A receipt is a single amount received:
// who paid, how much, how, and for what. Rent adds a run of monthly
// receipts (the HRA use), fees add a breakdown by head, donations add the
// 80G details. Your details and the payer's are remembered on this device.
const KINDS = {
  payment: {
    slug: "payment-receipt-format",
    label: "Payment receipt",
    title: "Payment Receipt",
    prefix: "PR-",
    issuer: "Your business",
    issuerName: "Business name",
    payer: "Received from",
    payerName: "Customer or company",
    purpose: "Invoice INV-104 / advance against order",
  },
  money: {
    slug: "money-receipt-format",
    label: "Money receipt",
    title: "Money Receipt",
    prefix: "MR-",
    issuer: "Received by",
    issuerName: "Your name or business",
    payer: "Received from",
    payerName: "Who paid",
    purpose: "Advance for booking / repayment of loan",
  },
  rent: {
    slug: "rent-receipt-format",
    label: "Rent receipt",
    title: "Rent Receipt",
    prefix: "RR-",
    issuer: "Landlord",
    issuerName: "Landlord's name",
    payer: "Tenant",
    payerName: "Tenant's name",
    issuerPan: "Landlord PAN",
    months: true,
    stamp: true,
  },
  fee: {
    slug: "fee-receipt-format",
    label: "Fee receipt",
    title: "Fee Receipt",
    prefix: "FR-",
    issuer: "School / institute",
    issuerName: "Institute name",
    payer: "Student",
    payerName: "Student's name",
    purpose: "Fees for April 2027",
    heads: true,
  },
  donation: {
    slug: "donation-receipt-format",
    label: "Donation receipt",
    title: "Donation Receipt",
    prefix: "DN-",
    issuer: "Organisation",
    issuerName: "Trust, society or NGO",
    payer: "Donor",
    payerName: "Donor's name",
    purpose: "General donation",
    issuerPan: "Organisation PAN",
    reg80g: true,
    payerPan: true,
  },
};
const ORDER = ["payment", "money", "rent", "fee", "donation"];
const MODES = ["Cash", "UPI", "Cheque", "Bank transfer", "Card"];
const REF_LABEL = { UPI: "UPI ref. / UTR", Cheque: "Cheque no. & bank", "Bank transfer": "UTR / ref. no.", Card: "Card ref." };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MAX_MONTHS = 24;
const STORE_KEY = "hc-tools-receipt-v1";

const DEFAULT = () => ({
  issuer: { name: "", address: "", phone: "", pan: "", reg: "" },
  payer: { name: "", address: "", pan: "", klass: "", roll: "" },
  amount: "",
  purpose: "",
  mode: "UPI",
  ref: "",
  property: "",
  monthFrom: "",
  monthTo: "",
  payDay: "5",
  heads: [
    { label: "Tuition fee", amount: "" },
    { label: "", amount: "" },
  ],
  stamp: false,
  notes: "",
});

function monthLabel(ym) {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}
// Every month from a to b inclusive ("2027-04" … "2028-03"), capped.
function monthRange(a, b) {
  if (!/^\d{4}-\d{2}$/.test(a) || !/^\d{4}-\d{2}$/.test(b)) return [];
  let [y, m] = a.split("-").map(Number);
  const [y2, m2] = b.split("-").map(Number);
  const out = [];
  while ((y < y2 || (y === y2 && m <= m2)) && out.length < MAX_MONTHS) {
    out.push(`${y}-${String(m).padStart(2, "0")}`);
    m += 1;
    if (m > 12) (m = 1), (y += 1);
  }
  return out;
}
function dayIn(ym, day) {
  const [y, m] = ym.split("-").map(Number);
  const last = new Date(y, m, 0).getDate();
  const d = Math.min(Math.max(1, Math.round(num(day)) || 1), last);
  return `${ym}-${String(d).padStart(2, "0")}`;
}
// "RR-007" + 2 → "RR-009", keeping the padding. No digits: append -2, -3…
function bumpNumber(base, k) {
  if (k === 0) return base;
  const m = String(base).match(/^(.*?)(\d+)(\D*)$/);
  if (!m) return `${base}-${k + 1}`;
  const n = String(Number(m[2]) + k).padStart(m[2].length, "0");
  return `${m[1]}${n}${m[3]}`;
}
const words = (amt) =>
  amt > 0 ? amountToWords({ rupees: Math.floor(amt), paise: Math.round((amt % 1) * 100) }) : "";

export default function ReceiptMaker({ kind = "payment" }) {
  const K = KINDS[kind];
  const [d, setD] = useState(DEFAULT);
  const [number, setNumber] = useState(`${K.prefix}001`);
  const [date, setDate] = useState("");
  const [loaded, setLoaded] = useState(false);
  const paperRef = useRef(null);
  const tracked = useRef(false);

  /* eslint-disable react-hooks/set-state-in-effect -- browser-only restore after mount */
  useEffect(() => {
    const today = todayISO();
    setDate(today);
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    } catch {}
    setD((x) => {
      const next = saved
        ? { ...x, ...saved, issuer: { ...x.issuer, ...saved.issuer }, payer: { ...x.payer, ...saved.payer } }
        : x;
      // Rent defaults to the current financial year, April to March.
      if (!next.monthFrom || !next.monthTo) {
        const [y, m] = today.split("-").map(Number);
        const fy = m >= 4 ? y : y - 1;
        return { ...next, monthFrom: `${fy}-04`, monthTo: `${fy + 1}-03` };
      }
      return next;
    });
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(d));
    } catch {}
  }, [d, loaded]);

  const touch = () => {
    if (!tracked.current) {
      tracked.current = true;
      trackTool(K.slug, "start");
    }
  };
  const set = (k, v) => (touch(), setD((x) => ({ ...x, [k]: v })));
  const setIssuer = (k, v) => (touch(), setD((x) => ({ ...x, issuer: { ...x.issuer, [k]: v } })));
  const setPayer = (k, v) => (touch(), setD((x) => ({ ...x, payer: { ...x.payer, [k]: v } })));
  const setHead = (i, k, v) => (
    touch(), setD((x) => ({ ...x, heads: x.heads.map((h, j) => (j === i ? { ...h, [k]: v } : h)) }))
  );

  const heads = K.heads ? d.heads.filter((h) => h.label.trim() && num(h.amount) > 0) : [];
  const amount = K.heads && heads.length ? heads.reduce((s, h) => s + num(h.amount), 0) : num(d.amount);

  // One receipt per month for rent, otherwise one.
  const receipts = useMemo(() => {
    if (!K.months) return [{ number, date, purpose: d.purpose }];
    return monthRange(d.monthFrom, d.monthTo).map((ym, k) => ({
      number: bumpNumber(number, k),
      date: dayIn(ym, d.payDay),
      purpose: `Rent for ${monthLabel(ym)}`,
    }));
  }, [K.months, number, date, d.purpose, d.monthFrom, d.monthTo, d.payDay]);

  const ready = d.payer.name.trim() && amount > 0 && receipts.length > 0;
  const fileBase = `${K.title.replace(/\s+/g, "-").toLowerCase()}-${(number || "draft").replace(/[^\w-]+/g, "")}`;

  // Warnings worth knowing, from the figures typed. Wording stays "usually"
  // and "ask your employer/CA": these are well-known rules, not tax advice.
  const hints = [];
  if (K.months && amount * 12 > 100000 && !d.issuer.pan.trim())
    hints.push("Annual rent is over ₹1 lakh, so an employer will usually ask for the landlord's PAN to allow HRA.");
  if (K.stamp && d.mode === "Cash" && amount > 5000 && !d.stamp)
    hints.push("Cash receipts above ₹5,000 usually carry a ₹1 revenue stamp. Tick the stamp box to leave space for it.");
  if (K.reg80g && d.mode === "Cash" && amount > 2000)
    hints.push("Cash donations above ₹2,000 don't qualify for an 80G deduction. UPI, cheque or bank transfer do.");

  const doPdf = () => {
    trackTool(K.slug, "download", { format: "pdf" });
    printOnly(paperRef.current);
  };
  const doWord = () => {
    trackTool(K.slug, "download", { format: "word" });
    downloadBlob(
      wordBlob(K.title, paperRef.current.innerHTML, ".tl-receipt{border:1pt solid #D9DCE0;padding:14pt;margin-bottom:18pt}"),
      `${fileBase}.doc`,
    );
  };

  return (
    <div className="tl-grid">
      <div className="tl-pane">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 22 }}>
          <span className="tl-hint">Make this a:</span>
          <nav className="tl-chips tl-doc-switch" aria-label="Other receipt formats">
            {ORDER.map((id) =>
              id === kind ? (
                <span key={id} className="tl-chip is-on" aria-current="page">
                  {KINDS[id].label}
                </span>
              ) : (
                <Link key={id} href={`/tools/${KINDS[id].slug}`} className="tl-chip">
                  {KINDS[id].label}
                </Link>
              ),
            )}
          </nav>
        </div>

        <p className="tl-pane-title">{K.issuer}</p>
        <div className="tl-row">
          <Field label={K.issuerName} value={d.issuer.name} onChange={(v) => setIssuer("name", v)} />
          <Field label="Phone (optional)" value={d.issuer.phone} onChange={(v) => setIssuer("phone", v)} inputMode="tel" />
        </div>
        <Field label="Address" value={d.issuer.address} onChange={(v) => setIssuer("address", v)} textarea />
        {(K.issuerPan || K.reg80g) && (
          <div className="tl-row">
            {K.issuerPan && (
              <Field
                label={K.issuerPan}
                value={d.issuer.pan}
                onChange={(v) => setIssuer("pan", v.toUpperCase())}
                placeholder="ABCDE1234F"
              />
            )}
            {K.reg80g && (
              <Field
                label="80G registration no. (if any)"
                value={d.issuer.reg}
                onChange={(v) => setIssuer("reg", v.toUpperCase())}
                placeholder="Optional"
              />
            )}
          </div>
        )}

        <p className="tl-pane-title" style={{ marginTop: 10 }}>
          {K.payer}
        </p>
        <div className="tl-row">
          <Field label={K.payerName} value={d.payer.name} onChange={(v) => setPayer("name", v)} />
          {K.payerPan && (
            <Field
              label="Donor PAN (optional)"
              value={d.payer.pan}
              onChange={(v) => setPayer("pan", v.toUpperCase())}
              placeholder="For the donor's 80G claim"
            />
          )}
          {K.heads && (
            <Field label="Class / course" value={d.payer.klass} onChange={(v) => setPayer("klass", v)} placeholder="Class 8 B" />
          )}
          {K.heads && <Field label="Roll / admission no." value={d.payer.roll} onChange={(v) => setPayer("roll", v)} />}
        </div>
        {!K.heads && (
          <Field
            label={K.months ? "Tenant's address (optional)" : "Address (optional)"}
            value={d.payer.address}
            onChange={(v) => setPayer("address", v)}
            textarea
          />
        )}

        <p className="tl-pane-title" style={{ marginTop: 10 }}>
          {K.months ? "Rent" : "Payment"}
        </p>
        {K.months && (
          <Field
            label="Rented property address"
            value={d.property}
            onChange={(v) => set("property", v)}
            placeholder="Flat no., building, area, city"
            textarea
          />
        )}
        {K.heads ? (
          <div className="tl-field">
            <span className="tl-label">Fee heads</span>
            {d.heads.map((h, i) => (
              <div key={i} className="tl-head-row">
                <input
                  className="tl-input"
                  aria-label={`Fee head ${i + 1}`}
                  value={h.label}
                  onChange={(e) => setHead(i, "label", e.target.value)}
                  placeholder="Transport / exam / admission fee"
                />
                <input
                  className="tl-input"
                  aria-label={`Fee head ${i + 1} amount`}
                  value={h.amount}
                  onChange={(e) => setHead(i, "amount", e.target.value)}
                  inputMode="decimal"
                  placeholder="₹"
                />
                <button
                  type="button"
                  className="tl-item-x"
                  aria-label={`Remove fee head ${i + 1}`}
                  onClick={() => setD((x) => ({ ...x, heads: x.heads.length > 1 ? x.heads.filter((_, j) => j !== i) : x.heads }))}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              className="tl-linkbtn"
              style={{ alignSelf: "flex-start" }}
              onClick={() => setD((x) => ({ ...x, heads: [...x.heads, { label: "", amount: "" }] }))}
            >
              + Add a fee head
            </button>
          </div>
        ) : (
          <div className="tl-row">
            <Field
              label={K.months ? "Rent per month (₹)" : "Amount (₹)"}
              value={d.amount}
              onChange={(v) => set("amount", v)}
              inputMode="decimal"
              placeholder="12000"
            />
          </div>
        )}
        <div className="tl-row">
          <label className="tl-field">
            <span className="tl-label">Paid by</span>
            <select className="tl-input" value={d.mode} onChange={(e) => set("mode", e.target.value)}>
              {MODES.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
          {d.mode !== "Cash" && (
            <Field label={REF_LABEL[d.mode]} value={d.ref} onChange={(v) => set("ref", v)} placeholder="Optional" />
          )}
        </div>
        {K.months ? (
          <div className="tl-row">
            <Field label="From month" type="month" value={d.monthFrom} onChange={(v) => set("monthFrom", v)} />
            <Field label="To month" type="month" value={d.monthTo} onChange={(v) => set("monthTo", v)} />
            <Field label="Paid on day" value={d.payDay} onChange={(v) => set("payDay", v)} inputMode="numeric" />
          </div>
        ) : (
          <Field label="Towards (purpose)" value={d.purpose} onChange={(v) => set("purpose", v)} placeholder={K.purpose} />
        )}

        <p className="tl-pane-title" style={{ marginTop: 10 }}>
          Details
        </p>
        <div className="tl-row">
          <Field label={K.months ? "First receipt no." : "Receipt no."} value={number} onChange={setNumber} />
          {!K.months && <Field label="Date" type="date" value={date} onChange={setDate} />}
        </div>
        {K.months && (
          <p className="tl-hint" style={{ marginTop: -6 }}>
            {receipts.length
              ? `${receipts.length} receipt${receipts.length > 1 ? "s" : ""}, numbered ${receipts[0].number} to ${receipts.at(-1).number}.`
              : "Choose a From month that comes before the To month."}
            {monthRange(d.monthFrom, d.monthTo).length === MAX_MONTHS ? ` At most ${MAX_MONTHS} at a time.` : ""}
          </p>
        )}
        {K.stamp && (
          <label className="tl-hint" style={{ display: "flex", gap: 8, alignItems: "center", margin: "6px 0 12px" }}>
            <input type="checkbox" checked={d.stamp} onChange={(e) => set("stamp", e.target.checked)} />
            Leave a box for a revenue stamp
          </label>
        )}
        <Field label="Note (optional)" value={d.notes} onChange={(v) => set("notes", v)} textarea />
        {hints.map((h) => (
          <p key={h} className="tl-note">
            {h}
          </p>
        ))}
        <div style={{ marginTop: 16 }}>
          <button
            type="button"
            className="tl-linkbtn is-quiet"
            onClick={() => {
              try {
                localStorage.removeItem(STORE_KEY);
              } catch {}
              setD(DEFAULT());
            }}
          >
            Clear everything saved on this device
          </button>
        </div>
      </div>

      <div className="tl-pane">
        <div className="tl-sticky">
          <p className="tl-pane-title">Preview</p>
          <ScaledPaper paperRef={paperRef}>
            {receipts.length === 0 && <p style={{ color: "#5C6068" }}>Your receipts appear here.</p>}
            {receipts.map((r) => (
              <Receipt key={r.number + r.date} r={r} K={K} d={d} heads={heads} amount={amount} />
            ))}
          </ScaledPaper>
          <div className="tl-btn-row">
            <button type="button" className="btn-primary tl-btn-sm" onClick={doPdf} disabled={!ready}>
              {receipts.length > 1 ? `Download ${receipts.length} receipts (PDF)` : "Download PDF"}
            </button>
            <button type="button" className="btn-ghost tl-btn-sm" onClick={doWord} disabled={!ready}>
              Word
            </button>
          </div>
          {!ready && (
            <p className="tl-hint" style={{ marginTop: 10 }}>
              Add {K.payerName.toLowerCase()} and {K.heads ? "at least one fee head with an amount" : "the amount"} to download.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

const muted = { color: "#5C6068" };
const cap = { fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", ...muted };

/* One receipt. Tables, not flex, so it survives Word's import; each receipt
   is kept whole on a printed page (two fit on an A4). */
function Receipt({ r, K, d, heads, amount }) {
  const { issuer, payer } = d;
  const ref = d.mode !== "Cash" && d.ref.trim() ? ` (${REF_LABEL[d.mode]}: ${d.ref.trim()})` : "";
  const purpose = [r.purpose, K.months && d.property.trim() ? `for the property at ${d.property.trim()}` : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="tl-receipt">
      <table width="100%" style={{ marginTop: 0 }}>
        <tbody>
          <tr>
            <td style={{ border: 0, padding: 0, verticalAlign: "top" }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{issuer.name || K.issuerName}</div>
              {issuer.address && <div style={{ ...muted, whiteSpace: "pre-line" }}>{issuer.address}</div>}
              {issuer.phone && <div style={muted}>{issuer.phone}</div>}
              {K.issuerPan && issuer.pan && <div>PAN: {issuer.pan}</div>}
              {K.reg80g && issuer.reg && <div>80G registration: {issuer.reg}</div>}
            </td>
            <td style={{ border: 0, padding: 0, verticalAlign: "top", textAlign: "right" }}>
              <h2 style={{ fontSize: 22 }}>{K.title.toUpperCase()}</h2>
              <div style={{ marginTop: 6 }}>
                No. <b>{r.number || "—"}</b>
              </div>
              <div>Date: {prettyDate(r.date)}</div>
            </td>
          </tr>
        </tbody>
      </table>
      <div className="tl-paper-rule" style={{ height: 3, background: "#A8D832", margin: "12px 0 14px" }} />

      <p style={{ fontSize: 15, lineHeight: 1.9, margin: 0 }}>
        Received with thanks from <b>{payer.name || K.payerName}</b>
        {K.heads && (payer.klass || payer.roll) ? ` (${[payer.klass, payer.roll && `Roll no. ${payer.roll}`].filter(Boolean).join(", ")})` : ""}
        {K.payerPan && payer.pan ? `, PAN ${payer.pan},` : ""}
        {!K.heads && payer.address ? `, ${payer.address.replace(/\s*\n\s*/g, ", ")},` : ""} the sum of{" "}
        <b>₹ {formatINR(amount)}</b>
        {amount > 0 && <> ({words(amount)})</>} by <b>{d.mode}</b>
        {ref}
        {purpose ? (
          <>
            {" "}
            towards <b>{purpose}</b>.
          </>
        ) : (
          "."
        )}
      </p>

      {K.heads && heads.length > 0 && (
        <table width="100%">
          <thead>
            <tr>
              <th>Fee head</th>
              <th className="num" align="right">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {heads.map((h, i) => (
              <tr key={i}>
                <td>{h.label}</td>
                <td className="num" align="right">
                  {formatINR(num(h.amount))}
                </td>
              </tr>
            ))}
            <tr className="tl-paper-total">
              <td style={{ borderTop: "1.5px solid #1C1E22" }}>Total</td>
              <td className="num" align="right" style={{ borderTop: "1.5px solid #1C1E22" }}>
                ₹ {formatINR(amount)}
              </td>
            </tr>
          </tbody>
        </table>
      )}
      {d.notes && <p style={{ ...muted, margin: "12px 0 0", whiteSpace: "pre-line" }}>{d.notes}</p>}

      <table width="100%" style={{ marginTop: 22 }}>
        <tbody>
          <tr>
            <td style={{ border: 0, padding: 0, verticalAlign: "bottom" }}>
              <span className="tl-receipt-amount">₹ {formatINR(amount)}</span>
            </td>
            {K.stamp && d.stamp && (
              <td style={{ border: 0, padding: 0, verticalAlign: "bottom", textAlign: "center", width: 110 }}>
                <div className="tl-stamp-box">Revenue stamp</div>
              </td>
            )}
            <td style={{ border: 0, padding: 0, textAlign: "right", verticalAlign: "bottom" }}>
              <div style={{ height: 30 }} />
              <div
                style={{
                  borderTop: "1px solid #9AA0A6",
                  display: "inline-block",
                  paddingTop: 4,
                  minWidth: 160,
                  ...muted,
                }}
              >
                {K.months ? "Landlord's signature" : "Received by (signature)"}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div style={{ ...cap, marginTop: 14, fontSize: 10 }}>This is a computer-generated receipt.</div>
    </div>
  );
}
