"use client";

import { useRef, useState } from "react";
import { formatINR } from "@/lib/tools/numberWords";
import { copyText, trackTool } from "@/lib/tools/browser";

// GST calculator: add GST to a price, or take it out of a GST-inclusive
// price (reverse GST), with the CGST/SGST or IGST split and the formula
// shown, so the visitor can check it and write it down.
const SLUG = "gst-calculator";
const RATES = [3, 5, 12, 18, 28, 40];
const r2 = (n) => Math.round(n * 100) / 100;

export function gstBreakup(amount, rate, inclusive) {
  const base = inclusive ? (amount * 100) / (100 + rate) : amount;
  const tax = inclusive ? amount - base : (amount * rate) / 100;
  const b = r2(base);
  const t = r2(tax);
  const half = r2(t / 2);
  return { base: b, tax: t, total: r2(b + t), cgst: half, sgst: r2(t - half) };
}

export default function GstCalculator() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("18");
  const [inclusive, setInclusive] = useState(false);
  const [interstate, setInterstate] = useState(false);
  const [copied, setCopied] = useState(false);
  const tracked = useRef(false);

  const a = Number(String(amount).replace(/,/g, ""));
  const r = Number(rate);
  const valid = Number.isFinite(a) && a > 0 && Number.isFinite(r) && r >= 0 && r <= 100;
  const x = valid ? gstBreakup(a, r, inclusive) : null;

  const touch = () => {
    if (!tracked.current) {
      tracked.current = true;
      trackTool(SLUG, "calculate");
    }
  };
  const onCopy = async () => {
    if (!x) return;
    const text = [
      `Amount before GST: ₹${formatINR(x.base)}`,
      interstate ? `IGST @ ${r}%: ₹${formatINR(x.tax)}` : `CGST @ ${r / 2}%: ₹${formatINR(x.cgst)}\nSGST @ ${r / 2}%: ₹${formatINR(x.sgst)}`,
      `Total with GST: ₹${formatINR(x.total)}`,
    ].join("\n");
    if (await copyText(text)) {
      setCopied(true);
      trackTool(SLUG, "copy", { variant: inclusive ? "remove" : "add" });
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className="tl-grid tl-grid-amount">
      <div className="tl-pane">
        <div className="tl-field">
          <span className="tl-label">I have</span>
          <div className="tl-seg tl-seg-2" role="group" aria-label="Is the amount with or without GST">
            <button type="button" aria-pressed={!inclusive} onClick={() => (touch(), setInclusive(false))}>
              Price before GST
            </button>
            <button type="button" aria-pressed={inclusive} onClick={() => (touch(), setInclusive(true))}>
              Price with GST
            </button>
          </div>
        </div>
        <label className="tl-field">
          <span className="tl-label">{inclusive ? "Amount including GST" : "Amount before GST"}</span>
          <div className="tl-amount-input">
            <span aria-hidden="true">₹</span>
            <input
              className="tl-input tl-input-xl"
              autoComplete="off"
              value={amount}
              onChange={(e) => (touch(), setAmount(e.target.value))}
              inputMode="decimal"
              aria-label={inclusive ? "Amount including GST in rupees" : "Amount before GST in rupees"}
            />
          </div>
        </label>
        <div className="tl-field">
          <span className="tl-label">GST rate</span>
          <div className="tl-chips">
            {RATES.map((v) => (
              <button
                key={v}
                type="button"
                className={`tl-chip${String(v) === rate ? " is-on" : ""}`}
                aria-pressed={String(v) === rate}
                onClick={() => (touch(), setRate(String(v)))}
              >
                {v}%
              </button>
            ))}
            <label className="tl-chip tl-chip-input">
              <span>Other</span>
              <input
                value={RATES.includes(Number(rate)) ? "" : rate}
                onChange={(e) => (touch(), setRate(e.target.value))}
                inputMode="decimal"
                aria-label="Other GST rate in percent"
                placeholder="%"
              />
            </label>
          </div>
        </div>
        <div className="tl-field">
          <span className="tl-label">Supply is</span>
          <div className="tl-seg tl-seg-2" role="group" aria-label="Intra-state or inter-state">
            <button type="button" aria-pressed={!interstate} onClick={() => setInterstate(false)}>
              Same state
            </button>
            <button type="button" aria-pressed={interstate} onClick={() => setInterstate(true)}>
              Other state
            </button>
          </div>
        </div>
      </div>

      <div className="tl-pane">
        <p className="tl-pane-title">Result</p>
        {!x ? (
          <p className="tl-word-empty">Type an amount and a rate between 0 and 100.</p>
        ) : (
          <>
            <table className="tl-gst-table">
              <tbody>
                <tr>
                  <th scope="row">Amount before GST</th>
                  <td>₹ {formatINR(x.base)}</td>
                </tr>
                {interstate ? (
                  <tr>
                    <th scope="row">IGST @ {r}%</th>
                    <td>₹ {formatINR(x.tax)}</td>
                  </tr>
                ) : (
                  <>
                    <tr>
                      <th scope="row">CGST @ {r / 2}%</th>
                      <td>₹ {formatINR(x.cgst)}</td>
                    </tr>
                    <tr>
                      <th scope="row">SGST @ {r / 2}%</th>
                      <td>₹ {formatINR(x.sgst)}</td>
                    </tr>
                  </>
                )}
                <tr>
                  <th scope="row">Total GST</th>
                  <td>₹ {formatINR(x.tax)}</td>
                </tr>
                <tr className="is-total">
                  <th scope="row">Total with GST</th>
                  <td>₹ {formatINR(x.total)}</td>
                </tr>
              </tbody>
            </table>
            <div className="tl-formula">
              <span className="tl-label">How it was worked out</span>
              {inclusive ? (
                <>
                  <code>
                    Before GST = {formatINR(a)} × 100 ÷ {100 + r} = {formatINR(x.base)}
                  </code>
                  <code>
                    GST = {formatINR(a)} − {formatINR(x.base)} = {formatINR(x.tax)}
                  </code>
                </>
              ) : (
                <>
                  <code>
                    GST = {formatINR(a)} × {r} ÷ 100 = {formatINR(x.tax)}
                  </code>
                  <code>
                    Total = {formatINR(a)} + {formatINR(x.tax)} = {formatINR(x.total)}
                  </code>
                </>
              )}
            </div>
            <div className="tl-btn-row">
              <button type="button" className="btn-ghost tl-btn-sm" onClick={onCopy}>
                {copied ? "Copied" : "Copy the breakup"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
