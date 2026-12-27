"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { downloadBlob, printOnly, trackTool } from "@/lib/tools/browser";
import { cssFont, drawQr, makeQr, wrap } from "@/lib/tools/qr";

// Google review QR: the business's own review link (from its Business
// Profile) drawn as a QR on a counter standee. A bare Place ID also works:
// it becomes Google's documented write-review link. No Google logo on the
// standee, on purpose: the word "Google" in plain type says enough without
// using their trademark artwork.
const SLUG = "google-review-qr-code";
const STORE_KEY = "hc-tools-review-v1";
const PLACE_ID = /^ChIJ[\w-]{10,}$/;
const HEADLINES = [
  { id: "en", top: "Enjoyed your visit?", main: "Review us on Google" },
  { id: "short", top: "Scan to review", main: "Rate us on Google" },
  { id: "hi", top: "आपका अनुभव कैसा रहा?", main: "Google पर रिव्यू दें" },
];
const GOOGLE_HOSTS = /(^|\.)(google\.[a-z.]+|g\.page|goo\.gl|maps\.app\.goo\.gl)$/i;

export function reviewUrl(input) {
  const t = input.trim();
  if (PLACE_ID.test(t)) return { url: `https://search.google.com/local/writereview?placeid=${t}`, google: true };
  let u;
  try {
    u = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`);
  } catch {
    return null;
  }
  if (!u.hostname.includes(".")) return null;
  return { url: u.href, google: GOOGLE_HOSTS.test(u.hostname) };
}

export default function ReviewQr() {
  const [link, setLink] = useState("");
  const [name, setName] = useState("");
  const [headline, setHeadline] = useState("en");
  const [loaded, setLoaded] = useState(false);
  const canvasRef = useRef(null);
  const standeeRef = useRef(null);
  const tracked = useRef(false);

  /* eslint-disable react-hooks/set-state-in-effect -- browser-only restore after mount */
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (s) {
        setLink(s.link || "");
        setName(s.name || "");
        setHeadline(s.headline || "en");
      }
    } catch {}
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ link, name, headline }));
    } catch {}
  }, [link, name, headline, loaded]);

  const parsed = useMemo(() => (link.trim() ? reviewUrl(link) : null), [link]);
  const url = parsed?.url || "";
  const H = HEADLINES.find((h) => h.id === headline) || HEADLINES[0];

  useEffect(() => {
    if (!url || !canvasRef.current) return;
    drawQr(canvasRef.current, makeQr(url), 8, 2);
    if (!tracked.current) {
      tracked.current = true;
      trackTool(SLUG, "generate", { variant: PLACE_ID.test(link.trim()) ? "place_id" : "link" });
    }
  }, [url, link]);

  const base = (name.trim() || "review").replace(/\s+/g, "-").toLowerCase().slice(0, 40);
  const downloadQr = () => {
    const c = document.createElement("canvas");
    drawQr(c, makeQr(url), 16, 4);
    c.toBlob((b) => downloadBlob(b, `google-review-qr-${base}.png`), "image/png");
    trackTool(SLUG, "download", { format: "qr_png" });
  };
  const downloadStandee = () => {
    const W = 1200;
    const HH = 1700;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = HH;
    const ctx = c.getContext("2d");
    const heading = cssFont("--font-heading", "sans-serif");
    const body = cssFont("--font-body", "sans-serif");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, W, HH);
    ctx.fillStyle = "#0D0E12";
    ctx.fillRect(0, 0, W, 360);
    ctx.textAlign = "center";
    ctx.fillStyle = "#A8D832";
    ctx.font = `600 40px ${body}`;
    ctx.fillText(H.top, W / 2, 105);
    ctx.fillStyle = "#F3F5F8";
    ctx.font = `700 84px ${heading}`;
    ctx.fillText(H.main, W / 2, 210);
    // Five stars.
    ctx.fillStyle = "#F5B400";
    ctx.font = `64px ${body}`;
    ctx.fillText("★ ★ ★ ★ ★", W / 2, 305);
    const qc = document.createElement("canvas");
    drawQr(qc, makeQr(url), 24, 2);
    const qs = 820;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qc, (W - qs) / 2, 430, qs, qs);
    ctx.fillStyle = "#1C1E22";
    ctx.font = `700 64px ${heading}`;
    const lines = wrap(ctx, name.trim(), W - 160, 2);
    lines.forEach((l, i) => ctx.fillText(l, W / 2, 430 + qs + 95 + i * 72));
    ctx.strokeStyle = "#D9DCE0";
    ctx.setLineDash([14, 12]);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(80, HH - 150);
    ctx.lineTo(W - 80, HH - 150);
    ctx.stroke();
    ctx.fillStyle = "#5C6068";
    ctx.font = `500 38px ${body}`;
    ctx.fillText("Scan with your phone camera · tap the stars · write a line", W / 2, HH - 80);
    c.toBlob((b) => downloadBlob(b, `google-review-standee-${base}.png`), "image/png");
    trackTool(SLUG, "download", { format: "standee_png" });
  };
  const print = () => {
    trackTool(SLUG, "download", { format: "print" });
    printOnly(standeeRef.current);
  };

  const bad = link.trim() !== "" && !parsed;

  return (
    <div className="tl-grid">
      <div className="tl-pane">
        <p className="tl-pane-title">Your review link</p>
        <label className="tl-field">
          <span className="tl-label">Google review link or Place ID</span>
          <input
            className="tl-input"
            value={link}
            onChange={(e) => setLink(e.target.value.trim())}
            placeholder="https://g.page/r/…/review"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={bad}
          />
          {bad ? (
            <span className="tl-error" style={{ marginTop: 0 }}>
              Paste the full link you copied from your Business Profile, or a Place ID starting with ChIJ.
            </span>
          ) : parsed && !parsed.google ? (
            <span className="tl-error" style={{ marginTop: 0 }}>
              This isn&apos;t a Google link. Check it opens your review box before printing.
            </span>
          ) : (
            <span className="tl-hint">Below the tool: where to copy it from your Business Profile.</span>
          )}
        </label>
        <label className="tl-field">
          <span className="tl-label">Business name</span>
          <input className="tl-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sharma Sweets" maxLength={60} />
        </label>
        <div className="tl-field">
          <span className="tl-label">Headline</span>
          <div className="tl-seg" role="group" aria-label="Headline">
            {HEADLINES.map((h) => (
              <button key={h.id} type="button" aria-pressed={headline === h.id} onClick={() => setHeadline(h.id)}>
                {h.main}
              </button>
            ))}
          </div>
        </div>
        <p className="tl-hint" style={{ marginTop: 6 }}>
          Before printing, scan it with your own phone: it should open the box with stars to write a review for your business.
        </p>
      </div>

      <div className="tl-pane">
        <p className="tl-pane-title">Your standee</p>
        <div className="tl-standee" ref={standeeRef}>
          <div className="tl-standee-top">
            <small>{H.top}</small>
            <strong>{H.main}</strong>
            <span className="tl-stars" aria-hidden="true">
              ★★★★★
            </span>
          </div>
          <div className="tl-standee-qr">
            {url ? (
              <canvas ref={canvasRef} role="img" aria-label={`QR code for the Google review link of ${name || "your business"}`} />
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
                Paste your review link to make the QR
              </div>
            )}
          </div>
          <p className="tl-standee-amt">{name.trim() || "Your business name"}</p>
          <div className="tl-standee-foot">Scan with your phone camera · tap the stars · write a line</div>
        </div>
        <div className="tl-btn-row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn-primary tl-btn-sm" onClick={downloadStandee} disabled={!url}>
            Download standee
          </button>
          <button type="button" className="btn-ghost tl-btn-sm" onClick={downloadQr} disabled={!url}>
            QR only (PNG)
          </button>
          <button type="button" className="btn-ghost tl-btn-sm" onClick={print} disabled={!url}>
            Print
          </button>
        </div>
      </div>
    </div>
  );
}
