"use client";

// Shared by the document-style tools (DocumentMaker, ReceiptMaker,
// SalarySlip, Letterhead): the scaled A4 preview, the form field, date
// helpers and the CSS Word reads when a sheet is saved as .doc.
import { useEffect, useRef, useState } from "react";

export const num = (v) => {
  const n = Number(String(v).replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
};
export const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

export function todayISO() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function prettyDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
export function addDays(iso, days) {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

// The sheet is laid out at true A4 width (794 CSS px = 210 mm at 96 dpi) and
// scaled down to fit the pane, so the preview is the exact page that prints:
// same line breaks, same proportions, at any screen size.
const A4_W = 794;
export function ScaledPaper({ paperRef, children }) {
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(0.6);
  const [height, setHeight] = useState(1123);
  useEffect(() => {
    const wrap = wrapRef.current;
    const paper = paperRef.current;
    if (!wrap || !paper) return;
    const measure = () => {
      const avail = wrap.clientWidth - 36; // wrap padding
      setScale(Math.min(1, avail / A4_W));
      setHeight(paper.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    ro.observe(paper);
    return () => ro.disconnect();
  }, [paperRef]);
  return (
    <div className="tl-paper-wrap" ref={wrapRef}>
      <div style={{ height: height * scale, position: "relative" }}>
        <div className="tl-paper" ref={paperRef} style={{ transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function Field({ label, value, onChange, textarea, type = "text", ...rest }) {
  return (
    <label className="tl-field">
      <span className="tl-label">{label}</span>
      {textarea ? (
        <textarea className="tl-input" rows={2} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
      ) : (
        <input className="tl-input" type={type} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
      )}
    </label>
  );
}

// Word reads a subset of CSS; this mirrors .tl-paper closely enough.
export const WORD_CSS = `body{font-family:Arial,sans-serif;font-size:10.5pt;color:#1C1E22}
h2{font-size:17pt;margin:0}table{width:100%;border-collapse:collapse;margin-top:10pt}
th{text-align:left;font-size:8pt;text-transform:uppercase;color:#4A4E55;background:#F2F4EC;border-bottom:1.5pt solid #88AF2A;padding:5pt}
td{padding:5pt;border-bottom:.5pt solid #E6E8EB;vertical-align:top}.num{text-align:right}`;


// A sheet as a Word document: Word opens HTML saved with a .doc name and
// keeps tables, so the layout survives for editing.
export function wordBlob(title, innerHTML, extraCss = "") {
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${WORD_CSS}${extraCss}</style></head><body>${innerHTML}</body></html>`;
  return new Blob(["\ufeff", html], { type: "application/msword" });
}
