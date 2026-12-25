"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import qrcode from "qrcode-generator";
import { downloadBlob, printOnly, trackTool } from "@/lib/tools/browser";
import { formatINR } from "@/lib/tools/numberWords";

// A UPI QR is just the standard NPCI deep link drawn as a QR:
//   upi://pay?pa=<vpa>&pn=<name>&am=<amount>&cu=INR&tn=<note>
// Nothing here touches a payment; the customer's own app does all of it.
const VPA = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,255}@[a-zA-Z][a-zA-Z0-9.-]{1,63}$/;
const STORE_KEY = "hc-tools-upi-v1";

export function upiUri({ vpa, name, amount, note }) {
  // The VPA goes in raw: its allowed characters (letters, digits, . _ - @)
  // are URL-safe, and some UPI apps fail to read an encoded "%40".
  const p = [`pa=${vpa.trim()}`];
  if (name.trim()) p.push(`pn=${encodeURIComponent(name.trim())}`);
  if (Number(amount) > 0) p.push(`am=${Number(amount).toFixed(2)}`);
  p.push("cu=INR");
  if (note.trim()) p.push(`tn=${encodeURIComponent(note.trim().slice(0, 50))}`);
  return `upi://pay?${p.join("&")}`;
}

function makeQr(text) {
  const qr = qrcode(0, "M");
  qr.addData(text, "Byte");
  qr.make();
  return qr;
}

function drawQr(canvas, qr, scale = 8, quiet = 4) {
  const n = qr.getModuleCount();
  const size = (n + quiet * 2) * scale;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#0B0F06";
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
}

function cssFont(varName, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return v || fallback;
}

// Wraps text onto at most `maxLines` lines that fit `maxWidth`.
function wrap(ctx, text, maxWidth, maxLines) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth || !line) line = test;
    else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, maxLines);
}

export default function UpiQr() {
  const [vpa, setVpa] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [loaded, setLoaded] = useState(false);
  const canvasRef = useRef(null);
  const standeeRef = useRef(null);
  const tracked = useRef(false);

  // Restoring from localStorage has to wait for mount (the server HTML can't
  // know it), so these setState calls in an effect are deliberate.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (s) {
        setVpa(s.vpa || "");
        setName(s.name || "");
      }
    } catch {}
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ vpa, name }));
    } catch {}
  }, [vpa, name, loaded]);

  const valid = VPA.test(vpa.trim());
  const amountOk = amount === "" || (Number(amount) > 0 && Number(amount) <= 100000);
  const uri = useMemo(() => (valid && amountOk ? upiUri({ vpa, name, amount, note }) : ""), [vpa, name, amount, note, valid, amountOk]);

  useEffect(() => {
    if (!uri || !canvasRef.current) return;
    drawQr(canvasRef.current, makeQr(uri), 8, 2);
    if (!tracked.current) {
      tracked.current = true;
      trackTool("upi-qr-code-generator", "generate", { variant: Number(amount) > 0 ? "fixed_amount" : "open_amount" });
    }
  }, [uri, amount]);

  const downloadQr = () => {
    const c = document.createElement("canvas");
    drawQr(c, makeQr(uri), 16, 4);
    c.toBlob((b) => downloadBlob(b, `upi-qr-${vpa.split("@")[0]}.png`), "image/png");
    trackTool("upi-qr-code-generator", "download", { format: "qr_png" });
  };

  const downloadStandee = () => {
    const W = 1200;
    const H = 1700;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    const heading = cssFont("--font-heading", "sans-serif");
    const body = cssFont("--font-body", "sans-serif");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, W, H);
    // Dark band with the name.
    ctx.fillStyle = "#0D0E12";
    ctx.fillRect(0, 0, W, 330);
    ctx.textAlign = "center";
    ctx.fillStyle = "#A8D832";
    ctx.font = `600 38px ${body}`;
    ctx.fillText("S C A N   &   P A Y", W / 2, 110);
    ctx.fillStyle = "#F3F5F8";
    ctx.font = `700 76px ${heading}`;
    const nameLines = wrap(ctx, name.trim() || vpa.split("@")[0], W - 140, 2);
    nameLines.forEach((l, i) => ctx.fillText(l, W / 2, nameLines.length === 1 ? 225 : 195 + i * 84));
    // QR.
    const qc = document.createElement("canvas");
    drawQr(qc, makeQr(uri), 24, 2);
    const qs = 860;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qc, (W - qs) / 2, 400, qs, qs);
    let y = 400 + qs + 90;
    ctx.fillStyle = "#1C1E22";
    if (Number(amount) > 0) {
      ctx.font = `700 72px ${heading}`;
      ctx.fillText(`₹ ${formatINR(Number(amount))}`, W / 2, y);
      y += 70;
    }
    ctx.fillStyle = "#4A4E55";
    ctx.font = `500 40px ${body}`;
    ctx.fillText(vpa.trim(), W / 2, y);
    // Footer.
    ctx.strokeStyle = "#D9DCE0";
    ctx.setLineDash([14, 12]);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(80, H - 150);
    ctx.lineTo(W - 80, H - 150);
    ctx.stroke();
    ctx.fillStyle = "#5C6068";
    ctx.font = `500 36px ${body}`;
    ctx.fillText("Pay with any UPI app · Google Pay · PhonePe · Paytm · BHIM", W / 2, H - 80);
    c.toBlob((b) => downloadBlob(b, `upi-standee-${vpa.split("@")[0]}.png`), "image/png");
    trackTool("upi-qr-code-generator", "download", { format: "standee_png" });
  };

  const print = () => {
    trackTool("upi-qr-code-generator", "download", { format: "print" });
    printOnly(standeeRef.current);
  };

  return (
    <div className="tl-grid">
      <div className="tl-pane">
        <p className="tl-pane-title">Your UPI details</p>
        <label className="tl-field">
          <span className="tl-label">UPI ID</span>
          <input
            className="tl-input"
            value={vpa}
            onChange={(e) => setVpa(e.target.value.replace(/\s/g, ""))}
            placeholder="yourname@okaxis"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={vpa !== "" && !valid}
          />
          {vpa !== "" && !valid ? (
            <span className="tl-error" style={{ marginTop: 0 }}>
              A UPI ID looks like name@bank, e.g. 9876543210@ybl
            </span>
          ) : (
            <span className="tl-hint">Find it in your UPI app under your profile.</span>
          )}
        </label>
        <label className="tl-field">
          <span className="tl-label">Name shown to the customer</span>
          <input className="tl-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sharma General Store" maxLength={60} />
        </label>
        <div className="tl-row">
          <label className="tl-field">
            <span className="tl-label">Fixed amount ₹ (optional)</span>
            <input
              className="tl-input"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))}
              placeholder="Leave blank for counter"
              aria-invalid={!amountOk}
            />
          </label>
          <label className="tl-field">
            <span className="tl-label">Note (optional)</span>
            <input className="tl-input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Invoice 104" maxLength={50} />
          </label>
        </div>
        {!amountOk && <p className="tl-error">Enter an amount above ₹0 and up to ₹1,00,000.</p>}
        <p className="tl-hint" style={{ marginTop: 6 }}>
          Before printing, scan it with your own phone and pay yourself a small amount once to check the name and UPI ID.
        </p>
      </div>

      <div className="tl-pane">
        <p className="tl-pane-title">Your standee</p>
        <div className="tl-standee" ref={standeeRef}>
          <div className="tl-standee-top">
            <small>Scan &amp; pay</small>
            <strong>{name.trim() || (valid ? vpa.split("@")[0] : "Your shop name")}</strong>
          </div>
          <div className="tl-standee-qr">
            {uri ? (
              <canvas ref={canvasRef} role="img" aria-label={`UPI QR code for ${vpa}`} />
            ) : (
              <div
                style={{
                  aspectRatio: "1",
                  display: "grid",
                  placeItems: "center",
                  border: "1.5px dashed #D9DCE0",
                  borderRadius: 8,
                  color: "#8A8F96",
                  fontSize: 13,
                  padding: 16,
                }}
              >
                Enter your UPI ID to make the QR
              </div>
            )}
          </div>
          {Number(amount) > 0 && amountOk && <p className="tl-standee-amt">₹ {formatINR(Number(amount))}</p>}
          <p className="tl-standee-id">{valid ? vpa.trim() : "yourname@bank"}</p>
          <div className="tl-standee-foot">Pay with any UPI app · Google Pay · PhonePe · Paytm · BHIM</div>
        </div>
        <div className="tl-btn-row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn-primary tl-btn-sm" onClick={downloadStandee} disabled={!uri}>
            Download standee
          </button>
          <button type="button" className="btn-ghost tl-btn-sm" onClick={downloadQr} disabled={!uri}>
            QR only (PNG)
          </button>
          <button type="button" className="btn-ghost tl-btn-sm" onClick={print} disabled={!uri}>
            Print
          </button>
        </div>
      </div>
    </div>
  );
}
