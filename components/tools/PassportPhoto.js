"use client";

import { useEffect, useRef, useState } from "react";
import { downloadBlob, printOnly, trackTool } from "@/lib/tools/browser";

// Passport photo maker: crop a photo to the chosen size (drag to move, slider
// to zoom), then lay copies out on a 6×4 inch photo-lab print or an A4 sheet
// at 300 dpi. All in the browser; the photo is never uploaded. No automatic
// background removal: that needs a large ML model, and a white wall does
// the job better.
const SLUG = "passport-size-photo-maker";
const DPI = 300;
const mm = (v) => Math.round((v / 25.4) * DPI);
const SIZES = [
  { id: "in", label: "35 × 45 mm", note: "Indian passport, most visas", w: 35, h: 45 },
  { id: "us", label: "2 × 2 in", note: "US visa", w: 51, h: 51 },
  { id: "stamp", label: "20 × 25 mm", note: "Stamp size", w: 20, h: 25 },
];
// margin: the blank border kept on each sheet. Labs print close to the edge
// (2 mm fits 8 photos on a 6×4); home printers can't print the outer 3-5 mm,
// so the A4 sheet keeps 6 mm. The A4 sheet is printed full-bleed at a true
// 210 mm (named page "tl-photos" in globals.css) so every photo measures what
// it should; printing it inside the usual 10 mm page margin would shrink it.
const SHEETS = {
  lab: { label: "6 × 4 in", w: 152.4, h: 101.6, margin: 2 },
  a4: { label: "A4", w: 210, h: 297, margin: 6 },
};
const GAP = 2; // mm between photos, for cutting
const FRAME_W = 260; // on-screen crop frame width in px

function layout(sheet, size) {
  const cols = Math.floor((sheet.w - 2 * sheet.margin + GAP) / (size.w + GAP));
  const rows = Math.floor((sheet.h - 2 * sheet.margin + GAP) / (size.h + GAP));
  return { cols: Math.max(0, cols), rows: Math.max(0, rows) };
}

export default function PassportPhoto() {
  const [img, setImg] = useState(null);
  const [error, setError] = useState("");
  const [sizeId, setSizeId] = useState("in");
  const [zoom, setZoom] = useState(1);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const [border, setBorder] = useState(true);
  const [sheetUrl, setSheetUrl] = useState("");
  const drag = useRef(null);
  const printRef = useRef(null);
  const size = SIZES.find((s) => s.id === sizeId);
  const fw = FRAME_W;
  const fh = Math.round((FRAME_W * size.h) / size.w);

  // Image scale at zoom 1: just covers the frame.
  const cover = img ? Math.max(fw / img.naturalWidth, fh / img.naturalHeight) : 1;
  const s = cover * zoom;
  const dw = img ? img.naturalWidth * s : 0;
  const dh = img ? img.naturalHeight * s : 0;
  // Keep the photo covering the frame: no empty edges.
  const clamp = (o) => ({
    x: Math.min(Math.max(o.x, (fw - dw) / 2), (dw - fw) / 2) || 0,
    y: Math.min(Math.max(o.y, (fh - dh) / 2), (dh - fh) / 2) || 0,
  });
  const o = clamp(off);
  const left = (fw - dw) / 2 + o.x;
  const top = (fh - dh) / 2 + o.y;

  const onFile = (e) => {
    const file = e.target.files?.[0] || e.dataTransfer?.files?.[0];
    setError("");
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return setError("Use a JPG, PNG or WebP photo.");
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      setImg(im);
      setZoom(1);
      setOff({ x: 0, y: 0 });
      trackTool(SLUG, "upload");
    };
    im.onerror = () => setError("This file couldn't be opened as an image.");
    im.src = url;
  };

  const onDown = (e) => {
    if (!img) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, o };
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const d = drag.current;
    setOff({ x: d.o.x + e.clientX - d.x, y: d.o.y + e.clientY - d.y });
  };
  const onUp = () => (drag.current = null);
  const nudge = (dx, dy) => setOff((p) => ({ x: clamp(p).x + dx, y: clamp(p).y + dy }));

  // One photo at 300 dpi, drawn with the same mapping as the frame.
  const renderPhoto = () => {
    const W = mm(size.w);
    const H = mm(size.h);
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    const k = W / fw;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, left * k, top * k, dw * k, dh * k);
    if (border) {
      ctx.strokeStyle = "#B8BCC2";
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, W - 2, H - 2);
    }
    return c;
  };
  const renderSheet = (sheetId) => {
    const sheet = SHEETS[sheetId];
    const { cols, rows } = layout(sheet, size);
    const c = document.createElement("canvas");
    c.width = mm(sheet.w);
    c.height = mm(sheet.h);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    const photo = renderPhoto();
    // Centre the grid on the sheet.
    const gw = cols * size.w + (cols - 1) * GAP;
    const gh = rows * size.h + (rows - 1) * GAP;
    const x0 = (sheet.w - gw) / 2;
    const y0 = (sheet.h - gh) / 2;
    for (let r = 0; r < rows; r++)
      for (let col = 0; col < cols; col++) ctx.drawImage(photo, mm(x0 + col * (size.w + GAP)), mm(y0 + r * (size.h + GAP)));
    return { canvas: c, count: rows * cols };
  };

  // Live preview of the 6×4 sheet (small).
  /* eslint-disable react-hooks/set-state-in-effect -- the preview is derived from a canvas, which only exists in the browser */
  useEffect(() => {
    if (!img) return setSheetUrl("");
    const t = setTimeout(() => setSheetUrl(renderSheet("lab").canvas.toDataURL("image/jpeg", 0.7)), 120);
    return () => clearTimeout(t);
    // renderSheet reads the values listed here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [img, sizeId, zoom, off.x, off.y, border]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const save = (canvas, name, format) => {
    canvas.toBlob((b) => downloadBlob(b, name), "image/jpeg", 0.95);
    trackTool(SLUG, "download", { format, variant: sizeId });
  };
  const doPrint = () => {
    const { canvas } = renderSheet("a4");
    const el = printRef.current;
    el.innerHTML = "";
    const im = document.createElement("img");
    im.src = canvas.toDataURL("image/jpeg", 0.95);
    im.alt = "";
    // Printed at true size so each photo measures what it should.
    im.style.cssText = "width:210mm;height:auto;display:block";
    el.appendChild(im);
    trackTool(SLUG, "download", { format: "print", variant: sizeId });
    im.onload = () => printOnly(el);
  };

  const labCount = (() => {
    const l = layout(SHEETS.lab, size);
    return l.cols * l.rows;
  })();
  const a4Count = (() => {
    const l = layout(SHEETS.a4, size);
    return l.cols * l.rows;
  })();

  return (
    <div className="tl-grid">
      <div className="tl-pane">
        <p className="tl-pane-title">1 · Photo and size</p>
        <label className="tl-drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => (e.preventDefault(), onFile(e))}>
          <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={onFile} />
          <strong>{img ? "Choose a different photo" : "Choose or drop a photo"}</strong>
          <span className="tl-hint">Face the camera, against a plain white or light wall.</span>
        </label>
        {error && <p className="tl-error">{error}</p>}
        <div className="tl-field" style={{ marginTop: 16 }}>
          <span className="tl-label">Photo size</span>
          <div className="tl-chips">
            {SIZES.map((z) => (
              <button
                key={z.id}
                type="button"
                className={`tl-chip${z.id === sizeId ? " is-on" : ""}`}
                aria-pressed={z.id === sizeId}
                onClick={() => (setSizeId(z.id), setOff({ x: 0, y: 0 }))}
              >
                {z.label} · {z.note}
              </button>
            ))}
          </div>
        </div>
        <label className="tl-hint" style={{ display: "flex", gap: 8, alignItems: "center", margin: "6px 0 0" }}>
          <input type="checkbox" checked={border} onChange={(e) => setBorder(e.target.checked)} />
          Thin grey border to cut along
        </label>
      </div>

      <div className="tl-pane">
        <p className="tl-pane-title">2 · Position your face</p>
        <div className="tl-crop-wrap">
          <div
            className="tl-crop"
            style={{ width: fw, height: fh, cursor: img ? "grab" : "default" }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            {img ? (
              // eslint-disable-next-line @next/next/no-img-element -- a blob: URL of the user's own photo
              <img
                src={img.src}
                alt="Your photo"
                draggable={false}
                style={{ position: "absolute", left, top, width: dw, height: dh, maxWidth: "none" }}
              />
            ) : (
              <span className="tl-crop-empty">Your photo appears here</span>
            )}
            <div className="tl-crop-guide" aria-hidden="true" />
          </div>
        </div>
        {img && (
          <>
            <label className="tl-field" style={{ marginTop: 14 }}>
              <span className="tl-label">Zoom</span>
              <input type="range" min="1" max="3" step="0.01" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
            </label>
            <div className="tl-nudge" role="group" aria-label="Move the photo">
              <button type="button" onClick={() => nudge(0, -4)} aria-label="Move up">
                ↑
              </button>
              <button type="button" onClick={() => nudge(0, 4)} aria-label="Move down">
                ↓
              </button>
              <button type="button" onClick={() => nudge(-4, 0)} aria-label="Move left">
                ←
              </button>
              <button type="button" onClick={() => nudge(4, 0)} aria-label="Move right">
                →
              </button>
            </div>
            <p className="tl-hint">Drag the photo or use the arrows. Keep your face inside the oval, with a little space above your head.</p>
          </>
        )}

        <p className="tl-pane-title" style={{ marginTop: 18 }}>
          3 · Download
        </p>
        {sheetUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- a data: URL drawn in the browser
          <img src={sheetUrl} alt={`Preview of a 6 by 4 inch sheet with ${labCount} photos`} className="tl-sheet-preview" />
        )}
        <div className="tl-btn-row">
          <button
            type="button"
            className="btn-primary tl-btn-sm"
            disabled={!img}
            onClick={() => save(renderSheet("lab").canvas, `passport-photos-6x4-${sizeId}.jpg`, "sheet_6x4")}
          >
            6×4 print ({labCount} photos)
          </button>
          <button
            type="button"
            className="btn-ghost tl-btn-sm"
            disabled={!img}
            onClick={() => save(renderSheet("a4").canvas, `passport-photos-a4-${sizeId}.jpg`, "sheet_a4")}
          >
            A4 sheet ({a4Count})
          </button>
          <button type="button" className="btn-ghost tl-btn-sm" disabled={!img} onClick={() => save(renderPhoto(), `passport-photo-${sizeId}.jpg`, "single")}>
            Single photo
          </button>
          <button type="button" className="btn-ghost tl-btn-sm" disabled={!img} onClick={doPrint}>
            Print A4 ({a4Count})
          </button>
        </div>
        <p className="tl-hint" style={{ marginTop: 10 }}>
          Photo shops print 6×4 for a few rupees. When printing A4 at home, choose &quot;Actual size&quot; (100%), not &quot;Fit to page&quot;.
        </p>
        <div ref={printRef} className="tl-print-sheet" />
      </div>
    </div>
  );
}
