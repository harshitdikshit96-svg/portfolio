"use client";

import { useEffect, useRef, useState } from "react";
import { amountToWords, formatINR } from "@/lib/tools/numberWords";
import { downloadBlob, printOnly, trackTool } from "@/lib/tools/browser";
import { Field, ScaledPaper, esc, num, wordBlob } from "@/components/tools/paper";

// Salary slip: employer, employee, earnings and deductions side by side, net
// pay in figures and words. Component names are only defaults; every line
// can be renamed or removed. No salary rule (PF, ESI, PT, TDS) is computed
// here: those depend on the state, the wage and the employer's choices, and a
// wrong automatic figure on a payslip is worse than a blank.
const SLUG = "salary-slip-format";
const STORE_KEY = "hc-tools-salary-v1";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const DEFAULT = () => ({
  company: { name: "", address: "" },
  emp: { name: "", id: "", designation: "", department: "", doj: "", pan: "", uan: "", bank: "" },
  workingDays: "30",
  paidDays: "30",
  prorate: false,
  earnings: [
    { label: "Basic", amount: "" },
    { label: "House rent allowance (HRA)", amount: "" },
    { label: "Conveyance allowance", amount: "" },
    { label: "Special allowance", amount: "" },
  ],
  deductions: [
    { label: "Provident fund (PF)", amount: "" },
    { label: "Professional tax", amount: "" },
    { label: "Income tax (TDS)", amount: "" },
  ],
});

const r2 = (n) => Math.round(n * 100) / 100;

export default function SalarySlip() {
  const [d, setD] = useState(DEFAULT);
  const [month, setMonth] = useState("");
  const [loaded, setLoaded] = useState(false);
  const paperRef = useRef(null);
  const tracked = useRef(false);

  /* eslint-disable react-hooks/set-state-in-effect -- browser-only restore after mount */
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved && saved.company) {
        setD((x) => ({ ...x, ...saved, company: { ...x.company, ...saved.company }, emp: { ...x.emp, ...saved.emp } }));
      }
    } catch {}
    // Default to last month: slips are usually made after the month ends.
    const now = new Date();
    const last = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    setMonth(`${last.getFullYear()}-${String(last.getMonth() + 1).padStart(2, "0")}`);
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
      trackTool(SLUG, "start");
    }
  };
  const set = (k, v) => (touch(), setD((x) => ({ ...x, [k]: v })));
  const setCo = (k, v) => (touch(), setD((x) => ({ ...x, company: { ...x.company, [k]: v } })));
  const setEmp = (k, v) => (touch(), setD((x) => ({ ...x, emp: { ...x.emp, [k]: v } })));
  const setLine = (list, i, k, v) => (
    touch(), setD((x) => ({ ...x, [list]: x[list].map((l, j) => (j === i ? { ...l, [k]: v } : l)) }))
  );

  // Optional pro-rating: amounts typed for a full month, scaled by paid days.
  const wd = num(d.workingDays);
  const pd = num(d.paidDays);
  const factor = d.prorate && wd > 0 && pd >= 0 && pd <= wd ? pd / wd : 1;
  const earnings = d.earnings
    .filter((l) => l.label.trim() && num(l.amount) > 0)
    .map((l) => ({ label: l.label, amount: r2(num(l.amount) * factor) }));
  const deductions = d.deductions
    .filter((l) => l.label.trim() && num(l.amount) > 0)
    .map((l) => ({ label: l.label, amount: num(l.amount) }));
  const gross = r2(earnings.reduce((s, l) => s + l.amount, 0));
  const totalDed = r2(deductions.reduce((s, l) => s + l.amount, 0));
  const net = r2(gross - totalDed);
  const words = net > 0 ? amountToWords({ rupees: Math.floor(net), paise: Math.round((net % 1) * 100) }) : "";
  const period = /^\d{4}-\d{2}$/.test(month) ? `${MONTHS[Number(month.slice(5)) - 1]} ${month.slice(0, 4)}` : "";
  const ready = d.emp.name.trim() && gross > 0;
  const fileBase = `salary-slip-${(d.emp.name || "employee").trim().replace(/\s+/g, "-").toLowerCase()}-${month}`;
  const view = { d, period, earnings, deductions, gross, totalDed, net, words };

  const doPdf = () => {
    trackTool(SLUG, "download", { format: "pdf" });
    printOnly(paperRef.current);
  };
  const doWord = () => {
    trackTool(SLUG, "download", { format: "word" });
    downloadBlob(wordBlob(`Salary slip ${period}`, paperRef.current.innerHTML), `${fileBase}.doc`);
  };
  const doExcel = () => {
    trackTool(SLUG, "download", { format: "excel" });
    downloadBlob(new Blob(["\ufeff", excelHtml(view)], { type: "application/vnd.ms-excel" }), `${fileBase}.xls`);
  };

  // A render helper, not a component: a component defined in here would be
  // remounted on every keystroke and the inputs would lose focus.
  const lines = (list, title, addLabel) => (
    <div className="tl-field">
      <span className="tl-label">{title}</span>
      {d[list].map((l, i) => (
        <div key={i} className="tl-head-row">
          <input
            className="tl-input"
            aria-label={`${title} ${i + 1} name`}
            value={l.label}
            onChange={(e) => setLine(list, i, "label", e.target.value)}
            placeholder="Name"
          />
          <input
            className="tl-input"
            aria-label={`${title} ${i + 1} amount`}
            value={l.amount}
            onChange={(e) => setLine(list, i, "amount", e.target.value)}
            inputMode="decimal"
            placeholder="₹"
          />
          <button
            type="button"
            className="tl-item-x"
            aria-label={`Remove ${title.toLowerCase()} ${i + 1}`}
            onClick={() => setD((x) => ({ ...x, [list]: x[list].filter((_, j) => j !== i) }))}
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        className="tl-linkbtn"
        style={{ alignSelf: "flex-start" }}
        onClick={() => setD((x) => ({ ...x, [list]: [...x[list], { label: "", amount: "" }] }))}
      >
        {addLabel}
      </button>
    </div>
  );

  return (
    <div className="tl-grid">
      <div className="tl-pane">
        <p className="tl-pane-title">Employer</p>
        <Field label="Company name" value={d.company.name} onChange={(v) => setCo("name", v)} placeholder="Sharma Traders Pvt Ltd" />
        <Field label="Address" value={d.company.address} onChange={(v) => setCo("address", v)} textarea />

        <p className="tl-pane-title" style={{ marginTop: 10 }}>
          Employee
        </p>
        <div className="tl-row">
          <Field label="Employee name" value={d.emp.name} onChange={(v) => setEmp("name", v)} />
          <Field label="Employee ID" value={d.emp.id} onChange={(v) => setEmp("id", v)} placeholder="Optional" />
        </div>
        <div className="tl-row">
          <Field label="Designation" value={d.emp.designation} onChange={(v) => setEmp("designation", v)} />
          <Field label="Department" value={d.emp.department} onChange={(v) => setEmp("department", v)} placeholder="Optional" />
        </div>
        <div className="tl-row">
          <Field label="Date of joining" type="date" value={d.emp.doj} onChange={(v) => setEmp("doj", v)} />
          <Field label="PAN" value={d.emp.pan} onChange={(v) => setEmp("pan", v.toUpperCase())} placeholder="Optional" />
        </div>
        <div className="tl-row">
          <Field label="UAN (PF)" value={d.emp.uan} onChange={(v) => setEmp("uan", v)} placeholder="Optional" />
          <Field label="Bank account" value={d.emp.bank} onChange={(v) => setEmp("bank", v)} placeholder="Bank, last 4 digits" />
        </div>

        <p className="tl-pane-title" style={{ marginTop: 10 }}>
          Pay period
        </p>
        <div className="tl-row">
          <Field label="Month" type="month" value={month} onChange={setMonth} />
          <Field label="Working days" value={d.workingDays} onChange={(v) => set("workingDays", v)} inputMode="numeric" />
          <Field label="Paid days" value={d.paidDays} onChange={(v) => set("paidDays", v)} inputMode="numeric" />
        </div>
        <label className="tl-hint" style={{ display: "flex", gap: 8, alignItems: "center", margin: "0 0 14px" }}>
          <input type="checkbox" checked={d.prorate} onChange={(e) => set("prorate", e.target.checked)} />
          Earnings below are for a full month: reduce them for unpaid days
        </label>

        {lines("earnings", "Earnings", "+ Add an earning")}
        {lines("deductions", "Deductions", "+ Add a deduction")}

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
            <Slip {...view} />
          </ScaledPaper>
          <div className="tl-btn-row">
            <button type="button" className="btn-primary tl-btn-sm" onClick={doPdf} disabled={!ready}>
              Download PDF
            </button>
            <button type="button" className="btn-ghost tl-btn-sm" onClick={doExcel} disabled={!ready}>
              Excel
            </button>
            <button type="button" className="btn-ghost tl-btn-sm" onClick={doWord} disabled={!ready}>
              Word
            </button>
          </div>
          {!ready && (
            <p className="tl-hint" style={{ marginTop: 10 }}>
              Add the employee&apos;s name and at least one earning to download.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

const muted = { color: "#5C6068" };

function prettyISO(iso) {
  if (!iso) return "";
  const [y, m, dd] = iso.split("-");
  return `${dd}/${m}/${y}`;
}

function Slip({ d, period, earnings, deductions, gross, totalDed, net, words }) {
  const { company, emp } = d;
  const info = [
    ["Employee name", emp.name],
    ["Employee ID", emp.id],
    ["Designation", emp.designation],
    ["Department", emp.department],
    ["Date of joining", prettyISO(emp.doj)],
    ["PAN", emp.pan],
    ["UAN", emp.uan],
    ["Bank account", emp.bank],
    ["Working days", d.workingDays],
    ["Paid days", d.paidDays],
  ].filter(([, v]) => String(v || "").trim());
  const pairs = [];
  for (let i = 0; i < info.length; i += 2) pairs.push([info[i], info[i + 1]]);
  const rows = Math.max(earnings.length, deductions.length, 1);
  const cell = (l) => (l ? [l.label, formatINR(l.amount)] : ["", ""]);
  return (
    <>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{company.name || "Company name"}</div>
        {company.address && <div style={{ ...muted, whiteSpace: "pre-line" }}>{company.address}</div>}
        <h2 style={{ fontSize: 17, marginTop: 12, letterSpacing: "0.06em" }}>
          SALARY SLIP{period ? ` FOR ${period.toUpperCase()}` : ""}
        </h2>
      </div>
      <div className="tl-paper-rule" style={{ height: 3, background: "#A8D832", margin: "12px 0 6px" }} />

      <table width="100%">
        <tbody>
          {pairs.length === 0 && (
            <tr>
              <td style={{ ...muted, textAlign: "center" }}>Employee details appear here.</td>
            </tr>
          )}
          {pairs.map(([a, b], i) => (
            <tr key={i}>
              <td style={{ ...muted, width: "20%" }}>{a[0]}</td>
              <td style={{ width: "30%", fontWeight: 600 }}>{a[1]}</td>
              <td style={{ ...muted, width: "20%" }}>{b ? b[0] : ""}</td>
              <td style={{ width: "30%", fontWeight: 600 }}>{b ? b[1] : ""}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <table width="100%">
        <thead>
          <tr>
            <th>Earnings</th>
            <th className="num" align="right">
              Amount ₹
            </th>
            <th style={{ borderLeft: "12px solid #fff" }}>Deductions</th>
            <th className="num" align="right">
              Amount ₹
            </th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, i) => {
            const [el, ea] = cell(earnings[i]);
            const [dl, da] = cell(deductions[i]);
            return (
              <tr key={i}>
                <td>{el}</td>
                <td className="num" align="right">
                  {ea}
                </td>
                <td style={{ borderLeft: "12px solid #fff" }}>{dl}</td>
                <td className="num" align="right">
                  {da}
                </td>
              </tr>
            );
          })}
          <tr className="tl-paper-total">
            <td style={{ borderTop: "1.5px solid #1C1E22" }}>Gross earnings</td>
            <td className="num" align="right" style={{ borderTop: "1.5px solid #1C1E22" }}>
              {formatINR(gross)}
            </td>
            <td style={{ borderTop: "1.5px solid #1C1E22", borderLeft: "12px solid #fff" }}>Total deductions</td>
            <td className="num" align="right" style={{ borderTop: "1.5px solid #1C1E22" }}>
              {formatINR(totalDed)}
            </td>
          </tr>
        </tbody>
      </table>

      <table width="100%" style={{ marginTop: 18 }}>
        <tbody>
          <tr>
            <td style={{ border: 0, padding: 0, verticalAlign: "middle" }}>
              <div style={{ fontSize: 11.5, letterSpacing: "0.08em", textTransform: "uppercase", ...muted }}>
                Net pay
              </div>
              <div style={{ fontWeight: 600, marginTop: 2 }}>{words}</div>
            </td>
            <td style={{ border: 0, padding: 0, textAlign: "right", verticalAlign: "middle" }}>
              <span className="tl-receipt-amount">₹ {formatINR(net)}</span>
            </td>
          </tr>
        </tbody>
      </table>

      <table width="100%" style={{ marginTop: 40 }}>
        <tbody>
          <tr>
            <td style={{ border: 0, padding: 0, ...muted, fontSize: 11.5, verticalAlign: "bottom" }}>
              This is a computer-generated salary slip.
            </td>
            <td style={{ border: 0, padding: 0, textAlign: "right" }}>
              <div style={{ height: 30 }} />
              <div
                style={{ borderTop: "1px solid #9AA0A6", display: "inline-block", paddingTop: 4, minWidth: 160, ...muted }}
              >
                For {company.name || "the employer"}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

function excelHtml({ d, period, earnings, deductions, gross, totalDed, net, words }) {
  const { company, emp } = d;
  const n = (v) => (v === "" ? "<td></td>" : `<td style="mso-number-format:'#,##0.00';text-align:right">${Number(v).toFixed(2)}</td>`);
  const b = "font-weight:bold";
  const rows = Math.max(earnings.length, deductions.length);
  const info = [
    ["Employee name", emp.name],
    ["Employee ID", emp.id],
    ["Designation", emp.designation],
    ["Department", emp.department],
    ["Date of joining", prettyISO(emp.doj)],
    ["PAN", emp.pan],
    ["UAN", emp.uan],
    ["Bank account", emp.bank],
    ["Working days", d.workingDays],
    ["Paid days", d.paidDays],
  ].filter(([, v]) => String(v || "").trim());
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"></head><body><table>
<tr><td colspan="4" style="font-size:15pt;${b}">${esc(company.name)}</td></tr>
${company.address ? `<tr><td colspan="4">${esc(company.address)}</td></tr>` : ""}
<tr><td colspan="4" style="${b}">Salary slip${period ? " for " + esc(period) : ""}</td></tr>
<tr><td colspan="4"></td></tr>
${info.map(([k, v]) => `<tr><td>${esc(k)}</td><td colspan="3">${esc(v)}</td></tr>`).join("")}
<tr><td colspan="4"></td></tr>
<tr style="${b};background:#F2F4EC"><td>Earnings</td><td>Amount</td><td>Deductions</td><td>Amount</td></tr>
${Array.from({ length: rows }, (_, i) => {
  const e = earnings[i];
  const x = deductions[i];
  return `<tr><td>${e ? esc(e.label) : ""}</td>${n(e ? e.amount : "")}<td>${x ? esc(x.label) : ""}</td>${n(x ? x.amount : "")}</tr>`;
}).join("")}
<tr style="${b}"><td>Gross earnings</td>${n(gross)}<td>Total deductions</td>${n(totalDed)}</tr>
<tr style="${b}"><td colspan="3">Net pay</td>${n(net)}</tr>
${words ? `<tr><td colspan="4">${esc(words)}</td></tr>` : ""}
</table></body></html>`;
}
