// Browser-only helpers shared by the tool widgets. Import from client
// components only.
import { trackEvent } from "@/lib/analytics";

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older Safari / non-secure contexts: fall back to a hidden textarea.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {}
    ta.remove();
    return ok;
  }
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/**
 * Prints one element on its own. It is copied into a container that is a
 * direct child of <body>, and the print rules in globals.css hide every
 * other child while body has .tl-printing. Copying (rather than printing in
 * place) frees it from the preview's scaling and position on the page.
 * Canvases are swapped for images, since a cloned canvas comes out blank.
 */
export function printOnly(el) {
  if (!el) return;
  const root = document.createElement("div");
  root.className = "tl-print-root";
  const clone = el.cloneNode(true);
  clone.style.transform = "none";
  const src = el.querySelectorAll("canvas");
  clone.querySelectorAll("canvas").forEach((c, i) => {
    const img = document.createElement("img");
    img.src = src[i].toDataURL("image/png");
    img.alt = "";
    img.style.cssText = "width:100%;height:auto;display:block;image-rendering:pixelated";
    c.replaceWith(img);
  });
  root.appendChild(clone);
  document.body.appendChild(root);
  document.body.classList.add("tl-printing");
  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    document.body.classList.remove("tl-printing");
    root.remove();
    window.removeEventListener("afterprint", done);
  };
  window.addEventListener("afterprint", done);
  window.print();
  // Some mobile browsers never fire afterprint.
  setTimeout(done, 60000);
}

/**
 * Tool analytics (forwarded to GA4 by GTM's "CE - tool events" trigger; see
 * docs/analytics-setup.md). Downloads get their own event name so they can be
 * counted (or made a key event) without filtering on a param; everything
 * else is tool_use with a tool_action.
 */
export function trackTool(tool, action, extra = {}) {
  if (action === "download") trackEvent("tool_download", { tool, ...extra });
  else trackEvent("tool_use", { tool, tool_action: action, ...extra });
}
