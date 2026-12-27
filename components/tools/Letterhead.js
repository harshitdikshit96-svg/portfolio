"use client";

import { useEffect, useRef, useState } from "react";
import { downloadBlob, printOnly, trackTool } from "@/lib/tools/browser";
import { Field, ScaledPaper, prettyDate, todayISO, wordBlob } from "@/components/tools/paper";

// Letterhead: your logo and details as a header and footer on an A4 page,
// with an optional letter typed in between. People searching "letterhead
// format" mostly want a Word file to keep typing letters on, so Word is a
// first-class download, not an afterthought.
const SLUG = "letterhead-format";
const STORE_KEY = "hc-tools-letterhead-v1";
const LAYOUTS = [
  { id: "left", label: "Classic" },
  { id: "center", label: "Centred" },
  { id: "split", label: "Split" },
];
// Ink colours chosen for contrast on white paper (all ≥ 4.5:1 for the name).
const COLOURS = [
  { id: "#1F3A68", label: "Navy" },
  { id: "#8B1E3F", label: "Maroon" },
  { id: "#1F6B3A", label: "Green" },
  { id: "#0E6670", label: "Teal" },
  { id: "#33363B", label: "Charcoal" },
  { id: "#5E7D17", label: "Olive" },
];

const DEFAULT = () => ({
  name: "",
  tagline: "",
  address: "",
  phone: "",
  email: "",
  website: "",
  regLine: "",
  logo: "",
  layout: "left",
  colour: COLOURS[0].id,
  letter: { to: "", subject: "", body: "", signName: "", signTitle: "" },
});

export default function Letterhead() {
  const [d, setD] = useState(DEFAULT);
  const [date, setDate] = useState("");
  const [withLetter, setWithLetter] = useState(false);
  const [logoError, setLogoError] = useState("");
  const [loaded, setLoaded] = useState(false);
  const paperRef = useRef(null);
  const tracked = useRef(false);

  /* eslint-disable react-hooks/set-state-in-effect -- browser-only restore after mount */
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved && typeof saved.name === "string") {
        setD((x) => ({ ...x, ...saved, letter: { ...x.letter, ...saved.letter } }));
      }
    } catch {}
    setDate(todayISO());
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(d));
    } catch {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify({ ...d, logo: "" }));
      } catch {}
    }
  }, [d, loaded]);

  const touch = () => {
    if (!tracked.current) {
      tracked.current = true;
      trackTool(SLUG, "start");
    }
  };
  const set = (k, v) => (touch(), setD((x) => ({ ...x, [k]: v })));
  const setLetter = (k, v) => (touch(), setD((x) => ({ ...x, letter: { ...x.letter, [k]: v } })));

  const onLogo = (e) => {
    const file = e.target.files?.[0];
    setLogoError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) return setLogoError("Choose an image file (PNG or JPG).");
    if (file.size > 400 * 1024) return setLogoError("Use a logo under 400 KB.");
    const reader = new FileReader();
    reader.onload = () => set("logo", String(reader.result));
    reader.readAsDataURL(file);
  };

  const ready = d.name.trim().length > 0;
  const fileBase = `letterhead-${(d.name || "business").trim().replace(/\s+/g, "-").toLowerCase()}`;

  const doPdf = () => {
    trackTool(SLUG, "download", { format: "pdf", variant: withLetter ? "letter" : "blank" });
    printOnly(paperRef.current);
  };
  const doWord = () => {
    trackTool(SLUG, "download", { format: "word", variant: withLetter ? "letter" : "blank" });
    downloadBlob(wordBlob(`${d.name} letterhead`, paperRef.current.innerHTML, "p{margin:0 0 8pt}"), `${fileBase}.doc`);
  };

  return (
    <div className="tl-grid">
      <div className="tl-pane">
        <p className="tl-pane-title">Your business</p>
        <div className="tl-row">
          <Field label="Business name" value={d.name} onChange={(v) => set("name", v)} placeholder="Sharma Traders" />
          <Field label="Tagline (optional)" value={d.tagline} onChange={(v) => set("tagline", v)} placeholder="Wholesale electricals since 1998" />
        </div>
        <Field label="Address" value={d.address} onChange={(v) => set("address", v)} placeholder="Shop no., street, city, PIN" textarea />
        <div className="tl-row">
          <Field label="Phone" value={d.phone} onChange={(v) => set("phone", v)} inputMode="tel" />
          <Field label="Email" value={d.email} onChange={(v) => set("email", v)} inputMode="email" />
        </div>
        <div className="tl-row">
          <Field label="Website (optional)" value={d.website} onChange={(v) => set("website", v)} placeholder="www.yourbusiness.in" />
          <Field label="GSTIN / CIN line (optional)" value={d.regLine} onChange={(v) => set("regLine", v)} placeholder="GSTIN: 09ABCDE1234F1Z5" />
        </div>
        <div className="tl-field">
          <span className="tl-label">Logo (optional)</span>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Upload your logo (optional)" onChange={onLogo} className="tl-hint" />
            {d.logo && (
              <button type="button" className="tl-linkbtn is-quiet" onClick={() => set("logo", "")}>
                Remove logo
              </button>
            )}
          </div>
          {logoError && <p className="tl-error">{logoError}</p>}
        </div>

        <p className="tl-pane-title" style={{ marginTop: 10 }}>
          Design
        </p>
        <div className="tl-field">
          <span className="tl-label">Layout</span>
          <div className="tl-seg" role="group" aria-label="Layout">
            {LAYOUTS.map((l) => (
              <button key={l.id} type="button" aria-pressed={d.layout === l.id} onClick={() => set("layout", l.id)}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div className="tl-field">
          <span className="tl-label">Colour</span>
          <div className="tl-swatches" role="group" aria-label="Colour">
            {COLOURS.map((c) => (
              <button
                key={c.id}
                type="button"
                className="tl-swatch"
                style={{ background: c.id }}
                aria-label={c.label}
                aria-pressed={d.colour === c.id}
                onClick={() => set("colour", c.id)}
              />
            ))}
          </div>
        </div>

        <label className="tl-hint" style={{ display: "flex", gap: 8, alignItems: "center", margin: "8px 0 14px" }}>
          <input type="checkbox" checked={withLetter} onChange={(e) => setWithLetter(e.target.checked)} />
          Type a letter on it too
        </label>
        {withLetter && (
          <>
            <div className="tl-row">
              <Field label="Date" type="date" value={date} onChange={setDate} />
              <Field label="Subject" value={d.letter.subject} onChange={(v) => setLetter("subject", v)} />
            </div>
            <Field label="To" value={d.letter.to} onChange={(v) => setLetter("to", v)} placeholder={"The Manager\nABC Pvt Ltd, Lucknow"} textarea />
            <label className="tl-field">
              <span className="tl-label">Letter</span>
              <textarea
                className="tl-input"
                rows={8}
                value={d.letter.body}
                onChange={(e) => setLetter("body", e.target.value)}
                placeholder={"Dear Sir/Madam,\n\n…"}
              />
            </label>
            <div className="tl-row">
              <Field label="Signed by" value={d.letter.signName} onChange={(v) => setLetter("signName", v)} />
              <Field label="Designation" value={d.letter.signTitle} onChange={(v) => setLetter("signTitle", v)} placeholder="Proprietor" />
            </div>
          </>
        )}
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
            <Sheet d={d} date={date} withLetter={withLetter} />
          </ScaledPaper>
          <div className="tl-btn-row">
            <button type="button" className="btn-primary tl-btn-sm" onClick={doPdf} disabled={!ready}>
              Download PDF
            </button>
            <button type="button" className="btn-ghost tl-btn-sm" onClick={doWord} disabled={!ready}>
              Word
            </button>
          </div>
          {!ready && (
            <p className="tl-hint" style={{ marginTop: 10 }}>
              Add your business name to download.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* The page. Tables for the header so Word keeps the layout; the sheet is a
   full A4 tall so the footer sits at the bottom when printed. */
function Sheet({ d, date, withLetter }) {
  const ink = d.colour;
  const contact = [d.phone, d.email, d.website].filter(Boolean);
  const name = <div style={{ fontSize: 26, fontWeight: 700, color: ink, lineHeight: 1.15 }}>{d.name || "Your business name"}</div>;
  const tagline = d.tagline && <div style={{ color: "#5C6068", marginTop: 2 }}>{d.tagline}</div>;
  // eslint-disable-next-line @next/next/no-img-element -- a data: URL the user picked; must also survive Word export
  const logo = d.logo && <img src={d.logo} alt="" style={{ maxHeight: 64, maxWidth: 170, display: "block" }} />;
  const details = (
    <div style={{ color: "#5C6068", fontSize: 12.5, lineHeight: 1.6 }}>
      {d.address && <div style={{ whiteSpace: "pre-line" }}>{d.address}</div>}
      {contact.length > 0 && <div>{contact.join("  ·  ")}</div>}
    </div>
  );
  let header;
  if (d.layout === "center") {
    header = (
      <div style={{ textAlign: "center" }}>
        {d.logo && <div style={{ display: "inline-block", marginBottom: 8 }}>{logo}</div>}
        {name}
        {tagline}
        <div style={{ marginTop: 6 }}>{details}</div>
      </div>
    );
  } else if (d.layout === "split") {
    header = (
      <table width="100%" style={{ marginTop: 0 }}>
        <tbody>
          <tr>
            <td style={{ border: 0, padding: 0, verticalAlign: "middle" }}>
              <table style={{ marginTop: 0, width: "auto" }}>
                <tbody>
                  <tr>
                    {d.logo && <td style={{ border: 0, padding: "0 14px 0 0", verticalAlign: "middle" }}>{logo}</td>}
                    <td style={{ border: 0, padding: 0, verticalAlign: "middle" }}>
                      {name}
                      {tagline}
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
            <td style={{ border: 0, padding: 0, verticalAlign: "middle", textAlign: "right", width: "42%" }}>{details}</td>
          </tr>
        </tbody>
      </table>
    );
  } else {
    header = (
      <table width="100%" style={{ marginTop: 0 }}>
        <tbody>
          <tr>
            {d.logo && <td style={{ border: 0, padding: "0 16px 0 0", verticalAlign: "top", width: 1 }}>{logo}</td>}
            <td style={{ border: 0, padding: 0, verticalAlign: "top" }}>
              {name}
              {tagline}
              <div style={{ marginTop: 6 }}>{details}</div>
            </td>
          </tr>
        </tbody>
      </table>
    );
  }
  const L = d.letter;
  return (
    <div className="tl-lh">
      <div>
        {header}
        <div style={{ height: 3, background: ink, margin: "14px 0 3px" }} />
        <div style={{ height: 1, background: ink, opacity: 0.35 }} />
      </div>
      <div className="tl-lh-body">
        {withLetter && (
          <div style={{ fontSize: 14, lineHeight: 1.75 }}>
            <p style={{ textAlign: "right", margin: "0 0 14px" }}>Date: {prettyDate(date)}</p>
            {L.to && <p style={{ whiteSpace: "pre-line", margin: "0 0 14px" }}>To,{"\n"}{L.to}</p>}
            {L.subject && (
              <p style={{ margin: "0 0 14px" }}>
                <b>Subject: {L.subject}</b>
              </p>
            )}
            {L.body && <p style={{ whiteSpace: "pre-line", margin: "0 0 26px" }}>{L.body}</p>}
            {(L.signName || L.signTitle) && (
              <p style={{ margin: 0 }}>
                <br />
                <br />
                <b>{L.signName}</b>
                {L.signTitle && (
                  <>
                    <br />
                    {L.signTitle}
                  </>
                )}
                <br />
                {d.name}
              </p>
            )}
          </div>
        )}
      </div>
      <div className="tl-lh-foot">
        <div style={{ height: 1, background: ink, opacity: 0.35, marginBottom: 8 }} />
        <div style={{ textAlign: "center", fontSize: 11.5, color: "#5C6068" }}>
          {[d.regLine, d.address.split("\n")[0]].filter(Boolean).join("  ·  ") || " "}
        </div>
      </div>
    </div>
  );
}
