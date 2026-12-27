"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { amountToWords, formatINR } from "@/lib/tools/numberWords";
import { downloadBlob, printOnly, trackTool } from "@/lib/tools/browser";
import { Field, ScaledPaper, WORD_CSS, addDays, esc, num, prettyDate, todayISO } from "@/components/tools/paper";

// One engine, many pages. The draft (your business, the other party, the
// items) is shared across them through localStorage, so a quotation can
// become an invoice, or a purchase order a challan, by switching page. The
// title, number and labels follow the page.
//
// Per-type options:
//   gst           show GST columns from the start (otherwise only once a line has GST)
//   numberLabel   label for the document number
//   partyLabel    heading for the other party (customer, vendor, consignee…)
//   validity      quotation-style "valid for N days"
//   rateOptional  a challan can list goods without prices; money columns hide
//   receiverSign  adds a receiver's signature box (challan, transport)
//   extra         extra detail fields shown under the party on the page
//   cols          column labels
//   firstItem     the starter line for a fresh draft
//   notesLabel / notesPlaceholder / footer
const TYPES = {
  invoice: {
    slug: "invoice-format",
    label: "Invoice",
    title: "Tax Invoice",
    prefix: "INV-",
    numberLabel: "Invoice no.",
    partyLabel: "Bill to",
    gst: true,
  },
  "gst-bill": {
    slug: "gst-bill-format",
    label: "GST bill",
    title: "Tax Invoice",
    prefix: "GST-",
    numberLabel: "Invoice no.",
    partyLabel: "Bill to",
    gst: true,
  },
  bill: {
    slug: "bill-format",
    label: "Simple bill",
    title: "Bill",
    prefix: "",
    numberLabel: "Bill no.",
    partyLabel: "Customer",
    gst: false,
  },
  "cash-memo": {
    slug: "cash-memo-format",
    label: "Cash memo",
    title: "Cash Memo",
    prefix: "CM-",
    numberLabel: "Memo no.",
    partyLabel: "Customer (M/s)",
    gst: false,
    footer: "Goods once sold will not be taken back.",
  },
  quotation: {
    slug: "quotation-format",
    label: "Quotation",
    title: "Quotation",
    prefix: "QT-",
    numberLabel: "Quotation no.",
    partyLabel: "Quotation for",
    gst: true,
    validity: true,
    notesLabel: "Terms",
    notesPlaceholder: "50% advance, balance on delivery. Delivery in 7 days.",
    footer: "This is a quotation, not a tax invoice.",
  },
  "purchase-order": {
    slug: "purchase-order-format",
    label: "Purchase order",
    title: "Purchase Order",
    prefix: "PO-",
    numberLabel: "PO no.",
    partyLabel: "Vendor",
    partyName: "Vendor name",
    gst: true,
    extra: [
      { k: "deliveryBy", label: "Deliver by", type: "date" },
      { k: "deliverTo", label: "Deliver to", placeholder: "Godown or site address, if not yours" },
      { k: "paymentTerms", label: "Payment terms", placeholder: "30 days from invoice" },
    ],
    notesLabel: "Terms",
    notesPlaceholder: "Please quote this PO number on your invoice. Goods must match the approved sample.",
    footer: "Please supply the items above on these terms and quote the PO number on your invoice.",
  },
  "delivery-challan": {
    slug: "delivery-challan-format",
    label: "Delivery challan",
    title: "Delivery Challan",
    prefix: "DC-",
    numberLabel: "Challan no.",
    partyLabel: "Consignee",
    partyName: "Consignee name",
    gst: false,
    rateOptional: true,
    receiverSign: true,
    extra: [
      { k: "reason", label: "Reason for sending", placeholder: "Supply on approval / job work / sale" },
      { k: "vehicle", label: "Vehicle no.", placeholder: "UP32 AB 1234" },
      { k: "ewayBill", label: "E-way bill no. (if any)", placeholder: "Optional" },
    ],
    footer: "Received the above goods in good condition.",
  },
  "hotel-bill": {
    slug: "hotel-bill-format",
    label: "Hotel bill",
    title: "Hotel Bill",
    prefix: "HB-",
    numberLabel: "Bill no.",
    partyLabel: "Guest",
    partyName: "Guest name",
    gst: true,
    extra: [
      { k: "room", label: "Room no.", placeholder: "204" },
      { k: "checkIn", label: "Check-in", type: "date" },
      { k: "checkOut", label: "Check-out", type: "date" },
      { k: "guests", label: "Guests", placeholder: "2 adults" },
    ],
    cols: { desc: "Particulars", qty: "Nights / qty" },
    firstItem: { desc: "Room charges", qty: "1", gst: "0" },
    footer: "Thank you for staying with us.",
  },
  "taxi-bill": {
    slug: "taxi-bill-format",
    label: "Taxi bill",
    title: "Taxi Bill",
    prefix: "TX-",
    numberLabel: "Bill no.",
    partyLabel: "Passenger / company",
    partyName: "Passenger or company",
    gst: true,
    extra: [
      { k: "vehicle", label: "Vehicle no.", placeholder: "UP32 AB 1234" },
      { k: "driver", label: "Driver", placeholder: "Driver's name" },
      { k: "pickup", label: "Pickup", placeholder: "Lucknow Airport" },
      { k: "drop", label: "Drop", placeholder: "Hazratganj" },
      { k: "tripDate", label: "Trip date", type: "date" },
    ],
    cols: { desc: "Particulars", qty: "Km / qty" },
    firstItem: { desc: "Fare", qty: "1", gst: "0" },
    footer: "Tolls and parking are as paid on the trip.",
  },
  "transport-bill": {
    slug: "transport-bill-format",
    label: "Transport bill",
    title: "Transport Bill",
    prefix: "TR-",
    numberLabel: "Bill no.",
    partyLabel: "Billed to (consignor)",
    partyName: "Consignor or company",
    gst: false,
    receiverSign: false,
    extra: [
      { k: "lr", label: "LR / GR no.", placeholder: "Consignment note no." },
      { k: "vehicle", label: "Vehicle no.", placeholder: "UP32 AB 1234" },
      { k: "from", label: "From", placeholder: "Kanpur" },
      { k: "to", label: "To", placeholder: "Delhi" },
      { k: "consignee", label: "Consignee", placeholder: "Who received the goods" },
    ],
    cols: { desc: "Particulars", qty: "Qty / trips" },
    firstItem: { desc: "Freight charges", qty: "1", gst: "0" },
  },
};

// The order shown in the "Make this a" switcher.
const SWITCH_ORDER = [
  "invoice",
  "gst-bill",
  "bill",
  "cash-memo",
  "quotation",
  "purchase-order",
  "delivery-challan",
  "hotel-bill",
  "taxi-bill",
  "transport-bill",
];

const GST_RATES = [0, 0.25, 3, 5, 12, 18, 28, 40];
const STORE_KEY = "hc-tools-doc-v1";

const emptyItem = (gst) => ({
  desc: "",
  hsn: "",
  qty: "1",
  rate: "",
  gst: String(gst),
});

const DEFAULT_DRAFT = (type) => ({
  seller: { name: "", address: "", gstin: "", phone: "", email: "", logo: "" },
  buyer: { name: "", address: "", gstin: "" },
  interstate: false,
  placeOfSupply: "",
  extra: {},
  items: [
    {
      ...emptyItem(TYPES[type].gst ? 18 : 0),
      ...(TYPES[type].firstItem || {}),
    },
  ],
  notes: "",
  bank: "",
  roundOff: true,
});

function compute(draft) {
  const lines = draft.items
    .filter((it) => it.desc.trim() || num(it.rate))
    .map((it) => {
      const qty = num(it.qty);
      const rate = num(it.rate);
      const gst = num(it.gst);
      const taxable = Math.round(qty * rate * 100) / 100;
      const tax = Math.round(((taxable * gst) / 100) * 100) / 100;
      return { ...it, qty, rate, gst, taxable, tax, total: taxable + tax };
    });
  const taxable = lines.reduce((s, l) => s + l.taxable, 0);
  const tax = lines.reduce((s, l) => s + l.tax, 0);
  const byRate = {};
  for (const l of lines) {
    if (!l.gst) continue;
    byRate[l.gst] = byRate[l.gst] || { taxable: 0, tax: 0 };
    byRate[l.gst].taxable += l.taxable;
    byRate[l.gst].tax += l.tax;
  }
  const raw = taxable + tax;
  const grand = draft.roundOff ? Math.round(raw) : Math.round(raw * 100) / 100;
  return {
    lines,
    taxable,
    tax,
    byRate,
    roundOff: grand - raw,
    grand,
    hasGst: tax > 0,
  };
}

// Labels and switches that depend on the type and on what has been typed.
function viewOf(type, c, showGst) {
  return {
    // A challan may list goods with no prices: then the money columns go.
    hideMoney: !!type.rateOptional && c.taxable === 0,
    notesLabel: type.notesLabel || "Notes",
    cols: { desc: "Description", unit: showGst ? "HSN/SAC" : "Unit", qty: "Qty", rate: "Rate", ...(type.cols || {}) },
  };
}
function extraRows(type, draft) {
  return (type.extra || [])
    .map((f) => {
      const v = draft.extra?.[f.k] || "";
      return { label: f.label.replace(/ \(.*\)$/, ""), value: f.type === "date" ? prettyDate(v) : v.trim() };
    })
    .filter((r) => r.value);
}

export default function DocumentMaker({ docType = "invoice" }) {
  const type = TYPES[docType];
  const [draft, setDraft] = useState(() => DEFAULT_DRAFT(docType));
  const [number, setNumber] = useState(`${type.prefix}001`);
  const [date, setDate] = useState("");
  const [validDays, setValidDays] = useState("15");
  const [title, setTitle] = useState(type.title);
  const [loaded, setLoaded] = useState(false);
  const [logoError, setLogoError] = useState("");
  const paperRef = useRef(null);
  const tracked = useRef(false);

  // Restore the saved draft and set today's date after mount (both are
  // browser-only, so doing it during render would mismatch the server HTML).
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved && saved.seller) {
        setDraft((d) => ({
          ...d,
          ...saved,
          seller: { ...d.seller, ...saved.seller },
          buyer: { ...d.buyer, ...saved.buyer },
          extra: { ...d.extra, ...(saved.extra || {}) },
        }));
      }
    } catch {}
    setDate(todayISO());
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(draft));
    } catch {
      // Quota (a large logo): keep everything except the logo.
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify({ ...draft, seller: { ...draft.seller, logo: "" } }));
      } catch {}
    }
  }, [draft, loaded]);

  const touch = () => {
    if (!tracked.current) {
      tracked.current = true;
      trackTool(type.slug, "start");
    }
  };
  const setSeller = (k, v) => (touch(), setDraft((d) => ({ ...d, seller: { ...d.seller, [k]: v } })));
  const setBuyer = (k, v) => (touch(), setDraft((d) => ({ ...d, buyer: { ...d.buyer, [k]: v } })));
  const setField = (k, v) => (touch(), setDraft((d) => ({ ...d, [k]: v })));
  const setExtra = (k, v) => (touch(), setDraft((d) => ({ ...d, extra: { ...d.extra, [k]: v } })));
  const setItem = (i, k, v) => (
    touch(),
    setDraft((d) => ({
      ...d,
      items: d.items.map((it, j) => (j === i ? { ...it, [k]: v } : it)),
    }))
  );
  const addItem = () =>
    setDraft((d) => ({
      ...d,
      items: [...d.items, emptyItem(d.items.at(-1)?.gst ?? (type.gst ? 18 : 0))],
    }));
  const removeItem = (i) =>
    setDraft((d) => ({
      ...d,
      items: d.items.length > 1 ? d.items.filter((_, j) => j !== i) : d.items,
    }));

  const onLogo = (e) => {
    const file = e.target.files?.[0];
    setLogoError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) return setLogoError("Choose an image file (PNG or JPG).");
    if (file.size > 400 * 1024) return setLogoError("Use a logo under 400 KB.");
    const reader = new FileReader();
    reader.onload = () => setSeller("logo", String(reader.result));
    reader.readAsDataURL(file);
  };

  const clearAll = () => {
    try {
      localStorage.removeItem(STORE_KEY);
    } catch {}
    setDraft(DEFAULT_DRAFT(docType));
  };

  const c = useMemo(() => compute(draft), [draft]);
  const showGst = type.gst || c.hasGst;
  const view = viewOf(type, c, showGst);
  const words =
    c.grand > 0
      ? amountToWords({
          rupees: Math.floor(c.grand),
          paise: Math.round((c.grand % 1) * 100),
        })
      : "";
  const fileBase = `${title.replace(/\s+/g, "-").toLowerCase()}-${(number || "draft").replace(/[^\w-]+/g, "")}`;
  const ready = c.lines.length > 0;

  const doPdf = () => {
    trackTool(type.slug, "download", { format: "pdf" });
    printOnly(paperRef.current);
  };
  const doWord = () => {
    trackTool(type.slug, "download", { format: "word" });
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${WORD_CSS}</style></head><body>${paperRef.current.innerHTML}</body></html>`;
    downloadBlob(new Blob(["\ufeff", html], { type: "application/msword" }), `${fileBase}.doc`);
  };
  const doExcel = () => {
    trackTool(type.slug, "download", { format: "excel" });
    downloadBlob(
      new Blob(
        [
          "\ufeff",
          excelHtml({
            title,
            number,
            date,
            validDays,
            docType,
            draft,
            c,
            showGst,
            words,
            type,
            view,
          }),
        ],
        {
          type: "application/vnd.ms-excel",
        },
      ),
      `${fileBase}.xls`,
    );
  };

  return (
    <div className="tl-grid">
      {/* ------------------------------------------------------------ form */}
      <div className="tl-pane">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 10,
            marginBottom: 22,
          }}
        >
          <span className="tl-hint">Make this a:</span>
          <nav className="tl-chips tl-doc-switch" aria-label="Other document formats">
            {SWITCH_ORDER.map((id) =>
              id === docType ? (
                <span key={id} className="tl-chip is-on" aria-current="page">
                  {TYPES[id].label}
                </span>
              ) : (
                <Link key={id} href={`/tools/${TYPES[id].slug}`} className="tl-chip">
                  {TYPES[id].label}
                </Link>
              ),
            )}
          </nav>
        </div>

        <p className="tl-pane-title">Your business</p>
        <div className="tl-row">
          <Field
            label="Business name"
            value={draft.seller.name}
            onChange={(v) => setSeller("name", v)}
            placeholder="Sharma Traders"
          />
          <Field
            label="Phone"
            value={draft.seller.phone}
            onChange={(v) => setSeller("phone", v)}
            placeholder="98xxxxxx10"
            inputMode="tel"
          />
        </div>
        <Field
          label="Address"
          value={draft.seller.address}
          onChange={(v) => setSeller("address", v)}
          placeholder="Shop no., street, city, PIN"
          textarea
        />
        <div className="tl-row">
          {showGst && (
            <Field
              label="GSTIN"
              value={draft.seller.gstin}
              onChange={(v) => setSeller("gstin", v.toUpperCase())}
              placeholder="09ABCDE1234F1Z5"
            />
          )}
          <Field
            label="Email (optional)"
            value={draft.seller.email}
            onChange={(v) => setSeller("email", v)}
            placeholder="you@business.in"
            inputMode="email"
          />
        </div>
        <div className="tl-field">
          <span className="tl-label">Logo (optional)</span>
          <div
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Upload your logo (optional)" onChange={onLogo} className="tl-hint" />
            {draft.seller.logo && (
              <button type="button" className="tl-linkbtn is-quiet" onClick={() => setSeller("logo", "")}>
                Remove logo
              </button>
            )}
          </div>
          {logoError && <p className="tl-error">{logoError}</p>}
        </div>

        <p className="tl-pane-title" style={{ marginTop: 10 }}>
          {type.partyLabel}
        </p>
        <div className="tl-row">
          <Field
            label={type.partyName || "Customer name"}
            value={draft.buyer.name}
            onChange={(v) => setBuyer("name", v)}
            placeholder="Customer or company"
          />
          {showGst && (
            <Field
              label="GSTIN (if any)"
              value={draft.buyer.gstin}
              onChange={(v) => setBuyer("gstin", v.toUpperCase())}
              placeholder="Optional"
            />
          )}
        </div>
        <Field
          label={`${(type.partyName || "Customer name").replace(/ name$| or .*$/, "")} address`}
          value={draft.buyer.address}
          onChange={(v) => setBuyer("address", v)}
          placeholder="Optional"
          textarea
        />

        <p className="tl-pane-title" style={{ marginTop: 10 }}>
          Details
        </p>
        <div className="tl-row">
          <Field label="Title on the page" value={title} onChange={setTitle} />
          <Field label={type.numberLabel} value={number} onChange={setNumber} />
          <Field label="Date" type="date" value={date} onChange={setDate} />
          {type.validity && (
            <Field label="Valid for (days)" value={validDays} onChange={setValidDays} inputMode="numeric" />
          )}
        </div>
        {type.extra && (
          <div className="tl-row">
            {type.extra.map((f) => (
              <Field
                key={f.k}
                label={f.label}
                type={f.type || "text"}
                value={draft.extra?.[f.k] || ""}
                onChange={(v) => setExtra(f.k, v)}
                placeholder={f.placeholder}
              />
            ))}
          </div>
        )}
        {showGst && (
          <div>
            <div className="tl-field">
              <span className="tl-label">Supply is</span>
              <div className="tl-seg" role="group" aria-label="Intra-state or inter-state">
                <button type="button" aria-pressed={!draft.interstate} onClick={() => setField("interstate", false)}>
                  Same state
                </button>
                <button type="button" aria-pressed={draft.interstate} onClick={() => setField("interstate", true)}>
                  Other state
                </button>
              </div>
              <span className="tl-hint">
                {draft.interstate ? "IGST is charged." : "GST is split into CGST + SGST."}
              </span>
            </div>
            <Field
              label="Place of supply"
              value={draft.placeOfSupply}
              onChange={(v) => setField("placeOfSupply", v)}
              placeholder="e.g. Uttar Pradesh (09)"
            />
          </div>
        )}

        <p className="tl-pane-title" style={{ marginTop: 10 }}>
          Items
        </p>
        <div className="tl-items">
          <div className="tl-item tl-item-head" aria-hidden="true">
            <span>{view.cols.desc}</span>
            <span>{view.cols.unit}</span>
            <span>{view.cols.qty}</span>
            <span>{view.cols.rate} ₹</span>
            <span>GST %</span>
            <span />
          </div>
          {draft.items.map((it, i) => (
            <div className="tl-item" key={i}>
              <input
                className="tl-input"
                aria-label={`Item ${i + 1} description`}
                value={it.desc}
                onChange={(e) => setItem(i, "desc", e.target.value)}
                placeholder="Item or service"
              />
              <input
                className="tl-input"
                aria-label={`Item ${i + 1} ${showGst ? "HSN or SAC" : "unit"}`}
                value={it.hsn}
                onChange={(e) => setItem(i, "hsn", e.target.value)}
                placeholder={showGst ? "8471" : "pcs"}
              />
              <input
                className="tl-input"
                aria-label={`Item ${i + 1} quantity`}
                value={it.qty}
                onChange={(e) => setItem(i, "qty", e.target.value)}
                inputMode="decimal"
              />
              <input
                className="tl-input"
                aria-label={`Item ${i + 1} rate`}
                value={it.rate}
                onChange={(e) => setItem(i, "rate", e.target.value)}
                inputMode="decimal"
                placeholder={type.rateOptional ? "optional" : "0"}
              />
              <select
                className="tl-input"
                aria-label={`Item ${i + 1} GST rate`}
                value={it.gst}
                onChange={(e) => setItem(i, "gst", e.target.value)}
              >
                {GST_RATES.map((r) => (
                  <option key={r} value={r}>
                    {r}%
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="tl-item-x"
                aria-label={`Remove item ${i + 1}`}
                onClick={() => removeItem(i)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
            margin: "12px 0 18px",
          }}
        >
          <button type="button" className="tl-linkbtn" onClick={addItem}>
            + Add another item
          </button>
          <label className="tl-hint" style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="checkbox" checked={draft.roundOff} onChange={(e) => setField("roundOff", e.target.checked)} />
            Round the total to the nearest rupee
          </label>
        </div>

        <details className="tl-details">
          <summary>Bank details, notes and terms</summary>
          <Field
            label="Bank / UPI details"
            value={draft.bank}
            onChange={(v) => setField("bank", v)}
            placeholder="A/c name, A/c no., IFSC, or UPI ID"
            textarea
          />
          <Field
            label={view.notesLabel}
            value={draft.notes}
            onChange={(v) => setField("notes", v)}
            placeholder={type.notesPlaceholder || "Thank you for your business."}
            textarea
          />
        </details>

        <div style={{ marginTop: 16 }}>
          <button type="button" className="tl-linkbtn is-quiet" onClick={clearAll}>
            Clear everything saved on this device
          </button>
        </div>
      </div>

      {/* --------------------------------------------------------- preview */}
      <div className="tl-pane">
        <div className="tl-sticky">
          <p className="tl-pane-title">Preview</p>
          <ScaledPaper paperRef={paperRef}>
            <Paper
              {...{
                title,
                number,
                date,
                validDays,
                docType,
                draft,
                c,
                showGst,
                words,
                type,
                view,
              }}
            />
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
              {type.rateOptional ? "Add at least one item to download." : "Add at least one item with a rate to download."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* The document itself. Tables, not flex/grid, so the same markup survives
   Word's HTML import and prints identically. */
function Paper({ title, number, date, validDays, draft, c, showGst, words, type, view }) {
  const { seller, buyer } = draft;
  const split = !draft.interstate;
  const muted = { color: "#5C6068" };
  return (
    <>
      <table width="100%" style={{ marginTop: 0 }}>
        <tbody>
          <tr>
            <td style={{ border: 0, padding: 0, verticalAlign: "top" }}>
              {seller.logo && (
                // eslint-disable-next-line @next/next/no-img-element -- a data: URL the user picked; must also survive Word export
                <img
                  src={seller.logo}
                  alt=""
                  style={{
                    maxHeight: 70,
                    maxWidth: 200,
                    display: "block",
                    marginBottom: 8,
                  }}
                />
              )}
              <div style={{ fontSize: 19, fontWeight: 700 }}>{seller.name || "Your business name"}</div>
              {seller.address && <div style={{ ...muted, whiteSpace: "pre-line" }}>{seller.address}</div>}
              {showGst && seller.gstin && <div>GSTIN: {seller.gstin}</div>}
              {(seller.phone || seller.email) && (
                <div style={muted}>{[seller.phone, seller.email].filter(Boolean).join(" · ")}</div>
              )}
            </td>
            <td
              style={{
                border: 0,
                padding: 0,
                verticalAlign: "top",
                textAlign: "right",
              }}
            >
              <h2>{(title || type.title).toUpperCase()}</h2>
              <div style={{ marginTop: 6 }}>
                {type.numberLabel} <b>{number || "—"}</b>
              </div>
              <div>Date: {prettyDate(date)}</div>
              {type.validity && num(validDays) > 0 && (
                <div style={muted}>Valid till: {prettyDate(addDays(date, num(validDays)))}</div>
              )}
            </td>
          </tr>
        </tbody>
      </table>
      <div className="tl-paper-rule" style={{ height: 3, background: "#A8D832", margin: "14px 0 14px" }} />
      <table width="100%" style={{ marginTop: 0 }}>
        <tbody>
          <tr>
            <td style={{ border: 0, padding: 0, verticalAlign: "top" }}>
              <div
                style={{
                  fontSize: 11.5,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  ...muted,
                }}
              >
                {type.partyLabel}
              </div>
              <div style={{ fontWeight: 700, marginTop: 2 }}>{buyer.name || type.partyName || "Customer name"}</div>
              {buyer.address && <div style={{ ...muted, whiteSpace: "pre-line" }}>{buyer.address}</div>}
              {showGst && buyer.gstin && <div>GSTIN: {buyer.gstin}</div>}
            </td>
            {showGst && draft.placeOfSupply && (
              <td
                style={{
                  border: 0,
                  padding: 0,
                  verticalAlign: "top",
                  textAlign: "right",
                }}
              >
                <div
                  style={{
                    fontSize: 11.5,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    ...muted,
                  }}
                >
                  Place of supply
                </div>
                <div style={{ marginTop: 2 }}>{draft.placeOfSupply}</div>
              </td>
            )}
          </tr>
        </tbody>
      </table>

      {extraRows(type, draft).length > 0 && (
        <table width="100%" className="tl-paper-meta">
          <tbody>
            <tr>
              {extraRows(type, draft).map((r) => (
                <td key={r.label} style={{ border: 0, padding: "0 14px 0 0", verticalAlign: "top" }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", ...muted }}>
                    {r.label}
                  </div>
                  <div style={{ marginTop: 2 }}>{r.value}</div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      )}

      <table width="100%">
        <thead>
          <tr>
            <th style={{ width: 22 }}>#</th>
            <th>{view.cols.desc}</th>
            <th>{view.cols.unit}</th>
            <th className="num" align="right">
              {view.cols.qty}
            </th>
            {!view.hideMoney && (
              <th className="num" align="right">
                {view.cols.rate}
              </th>
            )}
            {showGst && (
              <th className="num" align="right">
                Taxable
              </th>
            )}
            {showGst && (
              <th className="num" align="right">
                GST
              </th>
            )}
            {!view.hideMoney && (
              <th className="num" align="right">
                Amount
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {c.lines.length === 0 && (
            <tr>
              <td colSpan={view.hideMoney ? 4 : showGst ? 8 : 6} style={{ ...muted, textAlign: "center", padding: "22px 6px" }}>
                Your items appear here.
              </td>
            </tr>
          )}
          {c.lines.map((l, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{l.desc}</td>
              <td>{l.hsn}</td>
              <td className="num" align="right">
                {l.qty}
              </td>
              {!view.hideMoney && (
                <td className="num" align="right">
                  {formatINR(l.rate)}
                </td>
              )}
              {showGst && (
                <td className="num" align="right">
                  {formatINR(l.taxable)}
                </td>
              )}
              {showGst && (
                <td className="num" align="right">
                  {formatINR(l.tax)}
                  <div style={{ fontSize: 11, ...muted }}>{l.gst}%</div>
                </td>
              )}
              {!view.hideMoney && (
                <td className="num" align="right">
                  {formatINR(showGst ? l.total : l.taxable)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      <table width="100%">
        <tbody>
          <tr>
            <td
              style={{
                border: 0,
                padding: "0 16px 0 0",
                verticalAlign: "top",
                width: "55%",
              }}
            >
              {words && !view.hideMoney && (
                <>
                  <div
                    style={{
                      fontSize: 11.5,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      ...muted,
                    }}
                  >
                    Amount in words
                  </div>
                  <div style={{ fontWeight: 600, marginTop: 2 }}>{words}</div>
                </>
              )}
              {draft.bank && (
                <>
                  <div
                    style={{
                      fontSize: 11.5,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      marginTop: 12,
                      ...muted,
                    }}
                  >
                    Bank / UPI
                  </div>
                  <div style={{ whiteSpace: "pre-line" }}>{draft.bank}</div>
                </>
              )}
              {draft.notes && (
                <>
                  <div
                    style={{
                      fontSize: 11.5,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      marginTop: 12,
                      ...muted,
                    }}
                  >
                    {view.notesLabel}
                  </div>
                  <div style={{ whiteSpace: "pre-line" }}>{draft.notes}</div>
                </>
              )}
            </td>
            <td style={{ border: 0, padding: 0, verticalAlign: "top" }}>
              <table width="100%" style={{ marginTop: 0 }}>
                <tbody>
                  {view.hideMoney && (
                    <tr className="tl-paper-total">
                      <td style={{ borderTop: "1.5px solid #1C1E22", fontWeight: 700 }}>Total quantity</td>
                      <td className="num" align="right" style={{ borderTop: "1.5px solid #1C1E22", fontWeight: 700 }}>
                        {c.lines.reduce((t, l) => t + l.qty, 0)}
                      </td>
                    </tr>
                  )}
                  {!view.hideMoney && showGst && <SumRow label="Taxable value" value={c.taxable} />}
                  {!view.hideMoney &&
                    showGst &&
                    Object.entries(c.byRate).map(([rate, v]) =>
                      split ? (
                        <SumRows key={rate} rate={Number(rate)} tax={v.tax} />
                      ) : (
                        <SumRow key={rate} label={`IGST @ ${rate}%`} value={v.tax} />
                      ),
                    )}
                  {!view.hideMoney && !showGst && <SumRow label="Subtotal" value={c.taxable} />}
                  {!view.hideMoney && Math.abs(c.roundOff) >= 0.005 && <SumRow label="Round off" value={c.roundOff} />}
                  {!view.hideMoney && (
                  <tr className="tl-paper-total">
                    <td
                      style={{
                        borderTop: "1.5px solid #1C1E22",
                        fontWeight: 700,
                        fontSize: 16,
                      }}
                    >
                      Total
                    </td>
                    <td
                      className="num"
                      align="right"
                      style={{
                        borderTop: "1.5px solid #1C1E22",
                        fontWeight: 700,
                        fontSize: 16,
                      }}
                    >
                      ₹ {formatINR(c.grand)}
                    </td>
                  </tr>
                  )}
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>

      <table width="100%" style={{ marginTop: 34 }}>
        <tbody>
          <tr>
            <td
              style={{
                border: 0,
                padding: 0,
                ...muted,
                fontSize: 11.5,
                verticalAlign: "bottom",
              }}
            >
              {type.receiverSign && (
                <div style={{ marginBottom: 18, color: "#1C1E22", fontSize: 13 }}>
                  <div style={{ height: 34 }} />
                  <div
                    style={{
                      borderTop: "1px solid #9AA0A6",
                      display: "inline-block",
                      paddingTop: 4,
                      minWidth: 150,
                      color: "#5C6068",
                    }}
                  >
                    {"Receiver's signature"}
                  </div>
                </div>
              )}
              {type.footer || "This is a computer-generated document."}
            </td>
            <td style={{ border: 0, padding: 0, textAlign: "right" }}>
              <div>For {seller.name || "your business"}</div>
              <div style={{ height: 34 }} />
              <div
                style={{
                  borderTop: "1px solid #9AA0A6",
                  display: "inline-block",
                  paddingTop: 4,
                  minWidth: 150,
                  ...muted,
                }}
              >
                Authorised signatory
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

function SumRow({ label, value }) {
  return (
    <tr>
      <td>{label}</td>
      <td className="num" align="right">
        {formatINR(value)}
      </td>
    </tr>
  );
}
function SumRows({ rate, tax }) {
  const half = Math.round((tax / 2) * 100) / 100;
  return (
    <>
      <SumRow label={`CGST @ ${rate / 2}%`} value={half} />
      <SumRow label={`SGST @ ${rate / 2}%`} value={tax - half} />
    </>
  );
}

function excelHtml({ title, number, date, validDays, draft, c, showGst, words, type, view }) {
  const { seller, buyer } = draft;
  const money = !view.hideMoney;
  const cols = !money ? 4 : showGst ? 8 : 6;
  const row = (cells, style = "") => `<tr>${cells.map((x) => `<td style="${style}">${x}</td>`).join("")}</tr>`;
  const span = (text, style = "") => `<tr><td colspan="${cols}" style="${style}">${text}</td></tr>`;
  const n = (v) => `<td style="mso-number-format:'#,##0.00';text-align:right">${Number(v).toFixed(2)}</td>`;
  const head = [
    "#",
    view.cols.desc,
    view.cols.unit,
    view.cols.qty,
    ...(money ? [view.cols.rate] : []),
    ...(money && showGst ? ["Taxable", "GST"] : []),
    ...(money ? ["Amount"] : []),
  ];
  const lines = c.lines
    .map(
      (l, i) =>
        `<tr><td>${i + 1}</td><td>${esc(l.desc)}</td><td>${esc(l.hsn)}</td><td>${l.qty}</td>${
          money ? n(l.rate) : ""
        }${money && showGst ? `${n(l.taxable)}${n(l.tax)}` : ""}${money ? n(showGst ? l.total : l.taxable) : ""}</tr>`,
    )
    .join("");
  const sums = [];
  const sum = (label, v) =>
    sums.push(`<tr><td colspan="${cols - 1}" style="text-align:right">${label}</td>${n(v)}</tr>`);
  if (money) {
    if (showGst) {
      sum("Taxable value", c.taxable);
      for (const [rate, v] of Object.entries(c.byRate)) {
        if (draft.interstate) sum(`IGST @ ${rate}%`, v.tax);
        else {
          const half = Math.round((v.tax / 2) * 100) / 100;
          sum(`CGST @ ${rate / 2}%`, half);
          sum(`SGST @ ${rate / 2}%`, v.tax - half);
        }
      }
    } else sum("Subtotal", c.taxable);
    if (Math.abs(c.roundOff) >= 0.005) sum("Round off", c.roundOff);
  }
  const b = "font-weight:bold";
  const total = money
    ? `<tr><td colspan="${cols - 1}" style="text-align:right;${b}">Total</td><td style="mso-number-format:'#,##0.00';text-align:right;${b}">${c.grand.toFixed(2)}</td></tr>`
    : `<tr><td colspan="${cols - 1}" style="text-align:right;${b}">Total quantity</td><td style="${b}">${c.lines.reduce((t, l) => t + l.qty, 0)}</td></tr>`;
  const extras = extraRows(type, draft);
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>${esc(
    type.label,
  )}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body><table width="100%">
${span(esc((title || type.title).toUpperCase()), "font-size:16pt;font-weight:bold")}
${span(`${esc(seller.name)}${seller.address ? ", " + esc(seller.address) : ""}`)}
${showGst && seller.gstin ? span(`GSTIN: ${esc(seller.gstin)}`) : ""}
${span(
  `${esc(type.numberLabel)} ${esc(number)} · Date ${prettyDate(date)}${
    type.validity && num(validDays) > 0 ? ` · Valid till ${prettyDate(addDays(date, num(validDays)))}` : ""
  }`,
)}
${span(`${esc(type.partyLabel)}: ${esc(buyer.name)}${buyer.address ? ", " + esc(buyer.address) : ""}${showGst && buyer.gstin ? " · GSTIN " + esc(buyer.gstin) : ""}`)}
${showGst && draft.placeOfSupply ? span(`Place of supply: ${esc(draft.placeOfSupply)}`) : ""}
${extras.length ? span(extras.map((r) => `${esc(r.label)}: ${esc(r.value)}`).join(" · ")) : ""}
<tr><td colspan="${cols}"></td></tr>
${row(head.map(esc), b + ";background:#F2F4EC;border-bottom:1.5pt solid #88AF2A")}
${lines}
${sums.join("")}
${total}
${words && money ? span(`Amount in words: ${esc(words)}`) : ""}
${draft.bank ? span(`Bank / UPI: ${esc(draft.bank)}`) : ""}
${draft.notes ? span(`${esc(view.notesLabel)}: ${esc(draft.notes)}`) : ""}
${type.footer ? span(esc(type.footer)) : ""}
</table></body></html>`;
}
