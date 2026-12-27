"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { downloadBlob, trackTool } from "@/lib/tools/browser";

// Resizes an image to fit under a KB limit, entirely in the browser:
// optional exact dimensions first (centre-cropped to fill), then a binary
// search on JPEG quality, then — only if the quality floor still doesn't
// fit and the dimensions are free — a step down in pixels, repeated.
//
// "KB" is treated as 1,000 bytes for the limit. Forms differ on 1,000 vs
// 1,024; staying under the smaller number satisfies both.

const PRESETS = [20, 50, 100, 200];
const MAX_SIDE = 2400; // big phone photos are scaled to this first
const Q_MIN = 0.3;
const Q_MAX = 0.95;

const kb = (bytes) => (bytes / 1024).toFixed(bytes < 10240 ? 1 : 0);

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, url });
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("This file couldn't be opened as an image. Try a JPG or PNG."));
    };
    img.src = url;
  });
}

function toBlob(canvas, q) {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/jpeg", q));
}

function draw(img, w, h, { exact, clean }) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff"; // transparent PNGs become white, not black
  ctx.fillRect(0, 0, w, h);
  ctx.imageSmoothingQuality = "high";
  if (exact) {
    // Cover: fill the box and crop the overflow from the centre.
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * s;
    const dh = img.naturalHeight * s;
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  } else {
    ctx.drawImage(img, 0, 0, w, h);
  }
  if (clean) whitenBackground(ctx, w, h);
  return canvas;
}

// For signatures on paper: estimate the paper's brightness, push everything
// near it to white and deepen the ink, so shadows and paper texture drop out.
function whitenBackground(ctx, w, h) {
  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;
  const hist = new Uint32Array(256);
  for (let i = 0; i < px.length; i += 4) hist[(px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) | 0]++;
  // Paper level = the 70th percentile of brightness (most of a signature photo is paper).
  let acc = 0;
  let paper = 255;
  const target = (px.length / 4) * 0.7;
  for (let v = 0; v < 256; v++) {
    acc += hist[v];
    if (acc >= target) {
      paper = v;
      break;
    }
  }
  const cut = paper * 0.78;
  for (let i = 0; i < px.length; i += 4) {
    const lum = px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114;
    if (lum >= cut) {
      px[i] = px[i + 1] = px[i + 2] = 255;
    } else {
      const k = Math.max(0, lum / cut) * 0.6; // darker ink, keeps its colour
      px[i] *= k;
      px[i + 1] *= k;
      px[i + 2] *= k;
    }
  }
  ctx.putImageData(data, 0, 0);
}

// Highest JPEG quality at which this canvas fits under maxBytes, or null.
async function bestUnder(canvas, maxBytes) {
  let lo = Q_MIN;
  let hi = Q_MAX;
  let best = null;
  const top = await toBlob(canvas, Q_MAX);
  if (top.size <= maxBytes) return { blob: top, q: Q_MAX };
  for (let i = 0; i < 7; i++) {
    const mid = (lo + hi) / 2;
    const b = await toBlob(canvas, mid);
    if (b.size <= maxBytes) {
      best = { blob: b, q: mid };
      lo = mid;
    } else hi = mid;
  }
  return best;
}

async function growToMin(img, { w, h, size, minBytes, maxBytes, clean }) {
  for (let i = 0; i < 6; i++) {
    const s = Math.sqrt(minBytes / size) * 1.1;
    const cap = 6000 / Math.max(w, h);
    const k = Math.min(s, cap);
    if (k <= 1.01) return null;
    w = Math.round(w * k);
    h = Math.round(h * k);
    const fit = await bestUnder(draw(img, w, h, { exact: false, clean }), maxBytes);
    if (!fit) return null;
    if (fit.blob.size >= minBytes) return { blob: fit.blob, w, h, quality: fit.q };
    size = fit.blob.size;
  }
  return null;
}

async function fitUnder(img, { maxBytes, minBytes, width, height, clean }) {
  const exact = width > 0 && height > 0;
  let w;
  let h;
  if (exact) {
    w = width;
    h = height;
  } else if (width > 0) {
    w = width;
    h = Math.round((img.naturalHeight / img.naturalWidth) * width);
  } else if (height > 0) {
    h = height;
    w = Math.round((img.naturalWidth / img.naturalHeight) * height);
  } else {
    const s = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    w = Math.round(img.naturalWidth * s);
    h = Math.round(img.naturalHeight * s);
  }
  const fixed = width > 0 || height > 0;

  for (let attempt = 0; attempt < 8; attempt++) {
    const canvas = draw(img, w, h, { exact, clean });
    const top = await toBlob(canvas, Q_MAX);
    if (top.size <= maxBytes) {
      if (minBytes > 0 && top.size < minBytes && !fixed) {
        // Under the form's minimum even at top quality: add pixels until it
        // isn't (forms with a minimum reject a file that is too small).
        const grown = await growToMin(img, { w, h, size: top.size, minBytes, maxBytes, clean });
        if (grown) return grown;
      }
      return { blob: top, w, h, quality: Q_MAX, belowMin: minBytes > 0 && top.size < minBytes };
    }
    // Binary search for the highest quality that fits.
    let lo = Q_MIN;
    let hi = Q_MAX;
    let best = null;
    const floor = await toBlob(canvas, Q_MIN);
    if (floor.size <= maxBytes) {
      best = { blob: floor, q: Q_MIN };
      for (let i = 0; i < 7; i++) {
        const mid = (lo + hi) / 2;
        const b = await toBlob(canvas, mid);
        if (b.size <= maxBytes) {
          best = { blob: b, q: mid };
          lo = mid;
        } else hi = mid;
      }
      return { blob: best.blob, w, h, quality: best.q, belowMin: minBytes > 0 && best.blob.size < minBytes };
    }
    if (fixed) {
      return { blob: floor, w, h, quality: Q_MIN, tooBig: true };
    }
    // Still too big at the quality floor: shrink the pixels and try again.
    const s = Math.max(0.35, Math.sqrt(maxBytes / floor.size) * 0.92);
    w = Math.max(32, Math.round(w * s));
    h = Math.max(32, Math.round(h * s));
  }
  throw new Error("This image couldn't be brought under the limit. Try a higher limit.");
}

// minKb: some forms set a floor as well as a ceiling (RRB: 30-49 KB for the
// signature), so an exam page can start with both filled in.
export default function ImageResizer({ targetKb = 50, minKb: minKbDefault = "", signature = false, toolSlug }) {
  const [file, setFile] = useState(null);
  const [source, setSource] = useState(null); // { img, url }
  const [limit, setLimit] = useState(String(targetKb));
  const [minKb, setMinKb] = useState(String(minKbDefault));
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [clean, setClean] = useState(signature);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const resultUrl = useRef(null);
  const inputRef = useRef(null);
  const slug = toolSlug || (signature ? "signature-resize" : `resize-image-to-${targetKb}kb`);

  const onFile = useCallback(
    async (f) => {
      setError("");
      if (!f) return;
      if (!/^image\/(jpeg|png|webp|gif|bmp)$/.test(f.type)) {
        setError("Choose a JPG, PNG or WebP image.");
        return;
      }
      try {
        const loaded = await loadImage(f);
        setSource((prev) => {
          if (prev) URL.revokeObjectURL(prev.url);
          return loaded;
        });
        setFile(f);
        trackTool(slug, "upload");
      } catch (e) {
        setError(e.message);
      }
    },
    [slug]
  );

  // Re-run whenever the image or a setting changes (debounced for typing).
  useEffect(() => {
    if (!source) return;
    const maxKb = Number(limit);
    if (!(maxKb > 0)) return;
    let cancelled = false;
    const t = setTimeout(async () => {
      setBusy(true);
      setError("");
      try {
        const r = await fitUnder(source.img, {
          maxBytes: maxKb * 1000,
          minBytes: Number(minKb) > 0 ? Number(minKb) * 1000 : 0,
          width: Math.round(Number(width)) || 0,
          height: Math.round(Number(height)) || 0,
          clean,
        });
        if (cancelled) return;
        if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);
        resultUrl.current = URL.createObjectURL(r.blob);
        setResult({ ...r, url: resultUrl.current });
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setBusy(false);
      }
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [source, limit, minKb, width, height, clean]);

  useEffect(
    () => () => {
      if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);
    },
    []
  );

  const download = () => {
    if (!result) return;
    const base = (file?.name || "image").replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-").slice(0, 40) || "image";
    downloadBlob(result.blob, `${base}-${limit}kb.jpg`);
    trackTool(slug, "download", { format: "jpg", kb: Number(limit) });
  };

  const maxBytes = Number(limit) * 1000;
  const pct = result ? Math.min(100, (result.blob.size / maxBytes) * 100) : 0;

  return (
    <div className="tl-grid">
      <div className="tl-pane">
        <p className="tl-pane-title">{signature ? "Your signature photo" : "Your image"}</p>
        <label
          className={`tl-drop${over ? " is-over" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            onFile(e.dataTransfer.files?.[0]);
          }}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          <strong>{file ? file.name : signature ? "Choose your signature photo" : "Choose a photo or scan"}</strong>
          <span className="tl-hint">
            {file ? `${kb(file.size)} KB · ${source?.img.naturalWidth}×${source?.img.naturalHeight}px · tap to change` : "or drop it here · JPG, PNG or WebP"}
          </span>
        </label>
        {error && <p className="tl-error">{error}</p>}

        <p className="tl-pane-title" style={{ margin: "24px 0 10px" }}>
          Size limit
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <div className="tl-seg" role="group" aria-label="Size limit presets">
            {PRESETS.map((p) => (
              <button key={p} type="button" aria-pressed={Number(limit) === p} onClick={() => setLimit(String(p))}>
                {p} KB
              </button>
            ))}
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="tl-hint">or</span>
            <input
              className="tl-input"
              style={{ width: 86 }}
              inputMode="numeric"
              value={limit}
              onChange={(e) => setLimit(e.target.value.replace(/[^\d.]/g, ""))}
              aria-label="Maximum size in KB"
            />
            <span className="tl-hint">KB max</span>
          </label>
        </div>

        <details className="tl-details" style={{ marginTop: 22 }} open={signature}>
          <summary>Exact size in pixels, minimum KB{signature ? ", background" : ""}</summary>
          <div className="tl-row">
            <label className="tl-field">
              <span className="tl-label">Width (px)</span>
              <input className="tl-input" inputMode="numeric" value={width} onChange={(e) => setWidth(e.target.value.replace(/\D/g, ""))} placeholder="auto" />
            </label>
            <label className="tl-field">
              <span className="tl-label">Height (px)</span>
              <input className="tl-input" inputMode="numeric" value={height} onChange={(e) => setHeight(e.target.value.replace(/\D/g, ""))} placeholder="auto" />
            </label>
            <label className="tl-field">
              <span className="tl-label">Minimum KB</span>
              <input className="tl-input" inputMode="numeric" value={minKb} onChange={(e) => setMinKb(e.target.value.replace(/[^\d.]/g, ""))} placeholder="none" />
            </label>
          </div>
          <p className="tl-hint" style={{ margin: "-4px 0 14px" }}>
            Give both width and height and the image is cropped from the centre to exactly that size. Give one and the other follows the photo&apos;s shape.
          </p>
          <label className="tl-hint" style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="checkbox" checked={clean} onChange={(e) => setClean(e.target.checked)} />
            Clean the background to white (best for signatures on paper)
          </label>
        </details>
      </div>

      <div className="tl-pane">
        <p className="tl-pane-title">Result</p>
        <div className="tl-preview">
          {result ? (
            // eslint-disable-next-line @next/next/no-img-element -- a local blob: URL, nothing for next/image to optimise
            <img src={result.url} alt="Resized result" />
          ) : (
            <span className="tl-hint">{busy ? "Working…" : "Your resized image appears here."}</span>
          )}
        </div>

        <div className="tl-meter" aria-live="polite">
          <div className="tl-meter-bar">
            <div className={`tl-meter-fill${result?.tooBig ? " is-over" : ""}`} style={{ width: `${result ? pct : 0}%` }} />
          </div>
          <div className="tl-meter-legend">
            <span>{result ? `${kb(result.blob.size)} KB` : "—"}</span>
            <span>limit {limit || "—"} KB</span>
          </div>
        </div>

        <div className="tl-stats">
          <div className="tl-stat">
            <span>Before</span>
            <b>{file ? `${kb(file.size)} KB` : "—"}</b>
          </div>
          <div className="tl-stat">
            <span>After</span>
            <b className={result && !result.tooBig ? "is-good" : ""}>{result ? `${kb(result.blob.size)} KB` : "—"}</b>
          </div>
          <div className="tl-stat">
            <span>Pixels</span>
            <b>{result ? `${result.w}×${result.h}` : "—"}</b>
          </div>
        </div>

        {result?.tooBig && (
          <p className="tl-error">At these exact pixels the image can&apos;t get under {limit} KB. Use smaller dimensions or a higher limit.</p>
        )}
        {result?.belowMin && (
          <p className="tl-hint" style={{ marginTop: 10 }}>
            At these exact pixels the file stays under your minimum even at top quality. Enter larger dimensions to make it bigger.
          </p>
        )}

        <div className="tl-btn-row">
          <button type="button" className="btn-primary tl-btn-sm" onClick={download} disabled={!result || busy || result.tooBig}>
            {busy ? "Working…" : "Download JPG"}
          </button>
          {file && (
            <button type="button" className="btn-ghost tl-btn-sm" onClick={() => inputRef.current?.click()}>
              Use another image
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
