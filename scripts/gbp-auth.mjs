// One-time sign-in for the Google Business Profile API.
//
//   node --env-file=.env scripts/gbp-auth.mjs
//
// Needs GBP_CLIENT_ID and GBP_CLIENT_SECRET (a "Desktop app" OAuth client)
// in .env. Opens a local callback on 127.0.0.1, prints a Google sign-in
// URL — sign in as the account that OWNS the Business Profile — then
// prints GBP_REFRESH_TOKEN plus the account/location IDs to paste into
// .env and Vercel. Listing accounts/locations only works once Google has
// approved this project's Business Profile API access.
import http from "node:http";
import { randomBytes } from "node:crypto";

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

console.log("GBP_REFRESH_TOKEN=" + tokens.refresh_token);

const auth = { headers: { Authorization: `Bearer ${tokens.access_token}` } };
const accRes = await fetch("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", auth);
const accounts = await accRes.json();
if (!accRes.ok) {
  console.error("\nCouldn't list accounts (API access not approved yet?):", JSON.stringify(accounts.error ?? accounts));
  process.exit(0);
}

for (const acc of accounts.accounts ?? []) {
  const accountId = acc.name.split("/")[1];
  const locRes = await fetch(
    `https://mybusinessbusinessinformation.googleapis.com/v1/${acc.name}/locations?readMask=name,title&pageSize=100`,
    auth,
  );
  const locs = await locRes.json();
  for (const loc of locs.locations ?? []) {
    console.log(`\n# ${loc.title} (account: ${acc.accountName ?? acc.name})`);
    console.log("GBP_ACCOUNT_ID=" + accountId);
    console.log("GBP_LOCATION_ID=" + loc.name.split("/")[1]);
  }
  if (!locRes.ok) console.error(`Couldn't list locations for ${acc.name}:`, JSON.stringify(locs.error ?? locs));
}
