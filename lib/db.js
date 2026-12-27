import { neon } from "@neondatabase/serverless";

// DATABASE_URL is injected automatically once a Postgres (Neon) database is
// linked to this project in the Vercel dashboard — see
// docs/admin-panel-setup.md for the one-time setup this needs before any of
// this actually works. Reading it lazily (inside the function below, not at
// module scope) means a route that never touches the DB still loads fine
// even before that setup is done.
function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set — see docs/admin-panel-setup.md to link a Postgres database to this project."
    );
  }
  return neon(url);
}

export async function savePackageRequest({ name, phone, tierName, addonNames, total }) {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO package_requests (name, phone, tier_name, addon_names, total)
    VALUES (${name}, ${phone}, ${tierName}, ${JSON.stringify(addonNames)}::jsonb, ${total})
    RETURNING id, created_at
  `;
  return rows[0];
}

export async function getPackageRequests() {
  const sql = getSql();
  const rows = await sql`
    SELECT id, name, phone, tier_name, addon_names, total, created_at
    FROM package_requests
    ORDER BY created_at DESC
    LIMIT 500
  `;
  return rows;
}

// Contact-form submissions. Kept in its own table rather than folded into
// package_requests because the two capture genuinely different things: a
// package request is a priced configuration, a contact request is an
// open-ended enquiry with a service interest attached.
// found_via / referrer / landing_page were added 2026-12-27 (lead
// attribution, docs/aeo-geo-roadmap.md Step 0). Migration SQL is in
// docs/admin-panel-setup.md. Until it has run on production, Postgres
// rejects the new columns (42703, undefined_column): we then save the lead
// the old way with the attribution folded into `source`, so no enquiry is
// ever lost to a missing migration.
const UNDEFINED_COLUMN = "42703";

export async function saveContactRequest({ name, phone, email, service, message, source, foundVia, referrer, landingPage }) {
  const sql = getSql();
  try {
    const rows = await sql`
      INSERT INTO contact_requests (name, phone, email, service, message, source, found_via, referrer, landing_page)
      VALUES (${name}, ${phone}, ${email}, ${service}, ${message}, ${source}, ${foundVia}, ${referrer}, ${landingPage})
      RETURNING id, created_at
    `;
    return rows[0];
  } catch (err) {
    if (err?.code !== UNDEFINED_COLUMN) throw err;
    const folded = [source, foundVia && `via ${foundVia}`, referrer && `ref ${referrer}`, landingPage && `landed ${landingPage}`]
      .filter(Boolean)
      .join(" | ");
    const rows = await sql`
      INSERT INTO contact_requests (name, phone, email, service, message, source)
      VALUES (${name}, ${phone}, ${email}, ${service}, ${message}, ${folded || null})
      RETURNING id, created_at
    `;
    return rows[0];
  }
}

export async function getContactRequests() {
  const sql = getSql();
  try {
    return await sql`
      SELECT id, name, phone, email, service, message, source, found_via, referrer, landing_page, created_at
      FROM contact_requests
      ORDER BY created_at DESC
      LIMIT 500
    `;
  } catch (err) {
    if (err?.code !== UNDEFINED_COLUMN) throw err;
    return await sql`
      SELECT id, name, phone, email, service, message, source, created_at
      FROM contact_requests
      ORDER BY created_at DESC
      LIMIT 500
    `;
  }
}
