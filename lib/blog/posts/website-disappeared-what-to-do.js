import Link from "next/link";

export const meta = {
  slug: "website-disappeared-what-to-do",
  title: "My Website Disappeared: What to Do When the Domain Expires, It's Hacked, or the Developer Vanishes",
  metaTitle: "Website Disappeared? Expired Domain, Hack or Lost Developer",
  description:
    "Your website is suddenly gone. Here's how to tell why in five minutes — expired domain, unpaid hosting, a hack or a missing developer — and how to get it back.",
  keyword: "website disappeared what to do",
  keywords: [
    "domain expired website down",
    "how to recover a lost website",
    "developer disappeared with website",
    "recover website from wayback machine",
    "website hacked what to do",
  ],
  datePublished: "2026-11-27",
  readingMinutes: 8,
  relatedLanding: "website-recovery-services",
  projects: ["mushroom-dmr"],
  faqs: [
    {
      question: "How long do I have after my domain expires?",
      answer:
        "It depends on the extension and registrar, but most domains go through a grace period and then a redemption period — together often a month or more — during which the original owner can still renew, sometimes for an extra fee. After that the domain is released and anyone can register it.",
    },
    {
      question: "Can I recover my website if I have no backup?",
      answer:
        "Usually, at least the content. Public web archives such as the Wayback Machine keep snapshots of most sites, and text, images and documents can be pulled from them and rebuilt into a new working site.",
    },
    {
      question: "My developer has all the logins and has stopped replying. What can I do?",
      answer:
        "Look up the domain on a WHOIS service to see whose name it is in. If it is yours, the registrar can help you regain access. Whatever the answer, the site's content can usually be recovered from public archives and rebuilt on hosting you control.",
    },
    {
      question: "Will I lose my Google rankings?",
      answer:
        "Rankings fall while a site is offline, but they usually return once the same pages are back at the same addresses. Rebuilding the old URLs and requesting indexing in Google Search Console speeds that up.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        You search for your own business, click the link, and get an error page — or someone else&apos;s site, or a
        page full of ads. It&apos;s alarming, but in most cases the cause is one of four ordinary things, and you
        can tell which one in about five minutes. This is the order to check them in, and what to do about each.
      </p>

      <h2>Step 1: check the domain (two minutes)</h2>
      <p>
        Search your domain on any WHOIS lookup site. Three things matter: the <strong>expiry date</strong>, the{" "}
        <strong>status</strong>, and the <strong>registrant</strong> — whose name the domain is in.
      </p>
      <ul>
        <li>
          <strong>Expired, or a status like “redemptionPeriod” or “clientHold”:</strong> the domain wasn&apos;t
          renewed. Contact the registrar shown in the lookup straight away — during the grace and redemption
          periods the original owner can usually still renew it. Don&apos;t wait: once it is released, anyone can
          register it.
        </li>
        <li>
          <strong>Active, but registered to someone else (often your old developer or agency):</strong> the domain
          is technically theirs. Ask them to transfer it; if they don&apos;t respond, keep any invoices that show
          you paid for it and talk to the registrar.
        </li>
        <li>
          <strong>Active and in your name:</strong> the domain is fine — the problem is the hosting or the site
          itself. Move to step 2.
        </li>
      </ul>

      <h2>Step 2: check the hosting</h2>
      <p>
        If the domain is fine, the server behind it may have stopped. An unpaid hosting account is usually{" "}
        <em>suspended</em> for a while before anything is deleted, so log in to the hosting account (or find the
        invoice emails) and check for an overdue bill or a suspension notice. Paying it often brings the site
        straight back.
      </p>
      <p>
        If you don&apos;t know who the host is, ask whoever built the site — or look for renewal emails from
        companies like GoDaddy, Hostinger, BigRock or a local reseller.
      </p>

      <h2>Step 3: check whether it was hacked</h2>
      <p>
        Signs of a hack: your site redirects to a spam or gambling page, Google shows strange titles in Japanese or
        pharmacy terms, your browser warns that the site is dangerous, or the hosting company suspended it for
        malware. If so:
      </p>
      <ol>
        <li>Change every password — hosting, admin panel, FTP, email and the domain registrar.</li>
        <li>Ask the host whether they have a clean backup from before the hack.</li>
        <li>
          Restore the backup, then update or remove the outdated plugin or theme that let the attacker in —
          otherwise it happens again.
        </li>
        <li>
          In Google Search Console, check <em>Security issues</em> and request a review once it&apos;s clean.
        </li>
      </ol>

      <h2>Step 4: if there&apos;s no backup, recover from the archives</h2>
      <p>
        This is the part most people don&apos;t know: even with no backup at all, your content is usually not
        gone. The Internet Archive&apos;s Wayback Machine (web.archive.org) has been saving snapshots of public
        websites for decades. Enter your domain and you&apos;ll often see your site as it looked months or years
        ago — text, images, PDFs and all.
      </p>
      <p>
        Copying those pages back by hand works for a handful of pages. For a larger site, the content is better
        recovered systematically and rebuilt as a fresh site with the <strong>same page addresses</strong>, so
        the links and Google rankings you had point at real pages again.
      </p>
      <p>
        That&apos;s exactly what happened with the{" "}
        <Link href="/work/mushroom-dmr">Mushroom Society of India</Link>: the domain had expired, the site was
        offline, and the society had no copy of its content. It was recovered page by page from the archives —
        editorial board, history, journal back volumes, membership forms — and rebuilt as a fast Next.js site in
        five days.
      </p>

      <h2>Make sure it never happens again</h2>
      <ul>
        <li>Register the domain in your own name and email, with auto-renew and a card that won&apos;t expire.</li>
        <li>Keep your own copy of every login: registrar, hosting, admin panel, Google Business Profile.</li>
        <li>Make sure the site&apos;s code and content are backed up somewhere you control, not just on the server.</li>
        <li>If a developer manages it for you, add them as a user — don&apos;t let them own the accounts.</li>
      </ul>
      <p>
        If you&apos;ve checked all this and still don&apos;t know where your site went, or you need it rebuilt from
        what&apos;s left, a <Link href="/website-recovery-services">free recovery check</Link> will tell you what
        can be saved before you spend anything. And if the site is up but you suspect it isn&apos;t doing its job,
        start with a <Link href="/free-website-audit-lucknow">free website audit</Link>.
      </p>
    </>
  );
}
