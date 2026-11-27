// One-time sign-in for the Google Business Profile API.
//
//   node --env-file=.env scripts/gbp-auth.mjs
//
// Needs GBP_CLIENT_ID and GBP_CLIENT_SECRET (a "Desktop app" OAuth client)
// in .env. Opens a local callback on 127.0.0.1, prints a Google sign-in
// URL — sign in as the account that OWNS the Business Profile — then
// writes GBP_REFRESH_TOKEN plus the account/location IDs into .env (the
// token is never printed, so it doesn't end up in terminal logs). Copy
// them from .env into Vercel. Listing accounts/locations only works once
// Google has approved this project's Business Profile API access.
import http from "node:http";
import fs from "node:fs";
import { randomBytes } from "node:crypto";

const ENV_PATH = new URL("../.env", import.meta.url);

// Set or replace KEY=value lines in .env, leaving everything else as is.
function writeEnv(vars) {
  let text = fs.existsSync(ENV_PATH) ? fs.readFileSync(ENV_PATH, "utf8") : "";
  for (const [key, value] of Object.entries(vars)) {
    const line = `${key}=${value}`;
    const re = new RegExp(`^${key}=.*$`, "m");
    text = re.test(text) ? text.replace(re, line) : `${text.replace(/\n?$/, "\n")}${line}\n`;
  }
  fs.writeFileSync(ENV_PATH, text);
}

const { GBP_CLIENT_ID: clientId, GBP_CLIENT_SECRET: clientSecret } = process.env;
if (!clientId || !clientSecret) {
  console.error("Set GBP_CLIENT_ID and GBP_CLIENT_SECRET in .env first.");
  process.exit(1);
}

const PORT = 53682;
const redirectUri = `http://127.0.0.1:${PORT}/callback`;
const state = randomBytes(16).toString("hex");

const authUrl =
  "https://accounts.google.com/o/oauth2/v2/auth?" +
  new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "https://www.googleapis.com/auth/business.manage",
    access_type: "offline",
    prompt: "consent", // always issue a refresh token
    state,
  });

const code = await new Promise((resolve, reject) => {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, redirectUri);
    if (url.pathname !== "/callback") return res.writeHead(404).end();
    const ok = url.searchParams.get("state") === state && url.searchParams.get("code");
    res.writeHead(ok ? 200 : 400, { "Content-Type": "text/plain" });
    res.end(ok ? "Signed in — you can close this tab and go back to the terminal." : "Sign-in failed.");
    server.close();
    ok ? resolve(url.searchParams.get("code")) : reject(new Error(url.searchParams.get("error") || "state mismatch"));
  });
  server.listen(PORT, "127.0.0.1", () => {
    console.log("\nOpen this URL and sign in as the Business Profile owner:\n\n" + authUrl + "\n");
  });
});

const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ code, client_id: clientId, client_secret: clientSecret, redirect_uri: redirectUri, grant_type: "authorization_code" }),
});
const tokens = await tokenRes.json();
if (!tokens.refresh_token) {
  console.error("No refresh token returned:", tokens);
  process.exit(1);
}

writeEnv({ GBP_REFRESH_TOKEN: tokens.refresh_token });
console.log("Saved GBP_REFRESH_TOKEN to .env");

const auth = { headers: { Authorization: `Bearer ${tokens.access_token}` } };
const accRes = await fetch("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", auth);
const accounts = await accRes.json();
if (!accRes.ok) {
  console.error("\nCouldn't list accounts (API access not approved yet?):", JSON.stringify(accounts.error ?? accounts));
  process.exit(0);
}

const found = [];
for (const acc of accounts.accounts ?? []) {
  const accountId = acc.name.split("/")[1];
  const locRes = await fetch(
    `https://mybusinessbusinessinformation.googleapis.com/v1/${acc.name}/locations?readMask=name,title&pageSize=100`,
    auth,
  );
  const locs = await locRes.json();
  if (!locRes.ok) console.error(`Couldn't list locations for ${acc.name}:`, JSON.stringify(locs.error ?? locs));
  for (const loc of locs.locations ?? []) {
    found.push({ title: loc.title, account: acc.accountName ?? acc.name, accountId, locationId: loc.name.split("/")[1] });
  }
}

found.forEach((f, i) => console.log(`[${i}] ${f.title} (account: ${f.account}) GBP_ACCOUNT_ID=${f.accountId} GBP_LOCATION_ID=${f.locationId}`));
if (found.length === 1) {
  writeEnv({ GBP_ACCOUNT_ID: found[0].accountId, GBP_LOCATION_ID: found[0].locationId });
  console.log("Saved GBP_ACCOUNT_ID and GBP_LOCATION_ID to .env");
} else if (found.length === 0) {
  console.error("No locations found for this Google account. Sign in as the Business Profile owner/manager.");
} else {
  console.log("Several locations found: copy the right GBP_ACCOUNT_ID / GBP_LOCATION_ID into .env by hand.");
}
