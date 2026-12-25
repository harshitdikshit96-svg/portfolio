"use client";

import { useMemo, useRef, useState } from "react";
import { amountToWords, parseAmount, formatINR } from "@/lib/tools/numberWords";
import { copyText, trackTool } from "@/lib/tools/browser";

// All three ways of writing the amount, shown together: no toggles to hunt
// for, and the one you need is copied with one tap.
const VERSIONS = [
  { id: "en", label: "English", note: "lakh and crore" },
  { id: "hi", label: "हिंदी", note: "Hindi" },
  { id: "intl", label: "International", note: "million and billion" },
];

const EXAMPLES = ["49000", "1,25,000", "12,34,567.50", "5,00,00,000"];

export default function AmountInWords() {
  const [raw, setRaw] = useState("1,25,000");
  const [copied, setCopied] = useState("");
  const tracked = useRef(false);

  const parsed = useMemo(() => parseAmount(raw), [raw]);
  const words = useMemo(
    () => Object.fromEntries(VERSIONS.map((v) => [v.id, parsed ? amountToWords(parsed, { lang: v.id }) : ""])),
    [parsed]
  );
  const figure = parsed ? formatINR(parsed.rupees + parsed.paise / 100, { decimals: parsed.paise ? 2 : 0 }) : "";
  const invalid = raw.trim() !== "" && !parsed;

  const onChange = (value) => {
    setRaw(value);
    setCopied("");
    if (!tracked.current) {
      tracked.current = true;
      trackTool("amount-in-words", "convert");
    }
  };

  const onCopy = async (id) => {
    if (!words[id]) return;
    if (await copyText(words[id])) {
      setCopied(id);
      trackTool("amount-in-words", "copy", { variant: id });
      setTimeout(() => setCopied((c) => (c === id ? "" : c)), 2200);
    }
  };

  return (
    <div className="tl-grid tl-grid-amount">
      <div className="tl-pane">
        <p className="tl-pane-title">Amount in figures</p>
        <label className="tl-field">
          <span className="sr-only">Amount in rupees</span>
          <span className="tl-amount-input">
            <span aria-hidden="true">₹</span>
            <input
              className="tl-input tl-input-xl"
              inputMode="decimal"
              autoComplete="off"
              value={raw}
              onChange={(e) => onChange(e.target.value)}
              placeholder="1,25,000.50"
              aria-invalid={invalid}
            />
          </span>
        </label>
        {invalid && <p className="tl-error">Type a number, like 45000 or 1,25,000.50</p>}
        <p className="tl-hint" style={{ margin: "6px 0 8px" }}>
          Try one:
        </p>
        <div className="tl-chips">
          {EXAMPLES.map((ex) => (
            <button key={ex} type="button" className="tl-chip" onClick={() => onChange(ex)}>
              ₹{ex}
            </button>
          ))}
        </div>
        {figure && (
          <p className="tl-hint" style={{ marginTop: 22 }}>
            Reads as <b style={{ color: "#D6DAE0" }}>₹ {figure}</b> in figures. Paise are rounded to two decimals.
          </p>
        )}
      </div>

      <div className="tl-pane">
        <p className="tl-pane-title">In words</p>
        <div className="tl-words" aria-live="polite">
          {VERSIONS.map((v) => (
            <div key={v.id} className="tl-word-card">
              <div className="tl-word-head">
                <span>
                  <b lang={v.id === "hi" ? "hi" : undefined}>{v.label}</b> · {v.note}
                </span>
                <button
                  type="button"
                  className="tl-copy"
                  onClick={() => onCopy(v.id)}
                  disabled={!words[v.id]}
                  aria-label={`Copy the ${v.id === "hi" ? "Hindi" : v.label} words`}
                >
                  {copied === v.id ? "Copied ✓" : "Copy"}
                </button>
              </div>
              <p className="tl-word-text" lang={v.id === "hi" ? "hi" : "en"}>
                {words[v.id] || <span className="tl-word-empty">The words appear here as you type.</span>}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
