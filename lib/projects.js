import projAirimationLgImg from "../public/images/proj-airimation-lg.webp";
import projAirimationImg from "../public/images/proj-airimation.webp";
import projCareasyLgImg from "../public/images/proj-careasy-lg.webp";
import projChaalLgImg from "../public/images/proj-chaal-lg.webp";
import projClinicTemplateLgImg from "../public/images/proj-clinic-template-lg.webp";
import projMushroomDmrLgImg from "../public/images/proj-mushroom-dmr-lg.webp";
import projOmsLgImg from "../public/images/proj-oms-lg.webp";
import projShroomlyLgImg from "../public/images/proj-shroomly-lg.webp";
import projShivanjiLgImg from "../public/images/proj-shivanji-lg.webp";
import projKenzmirLgImg from "../public/images/proj-kenzmir-lg.webp";
import projQareebLgImg from "../public/images/proj-qareeb-lg.webp";
import projHandyRecorderLgImg from "../public/images/proj-handyrecorder-lg.webp";
// Thumbnails are static imports, so each URL carries a content hash: a new
// screenshot (npm run thumbnails) gets a new URL and is never hidden behind
// a cached copy of the old one. `.src` is that hashed URL as a string.

// Case-study data for /work, /work/[slug], the homepage and the landing
// pages' proof sections. Server-rendered only — import it from server
// components, never from a "use client" file, or every case study's full
// story ships to the browser.
//
// HOW THESE ARE WRITTEN. Each project is a story about a person or a
// business with a problem, not a showcase of technology:
//   story.problem  — what was going wrong for them, in their words
//   story.solution — what we did about it, in plain language
//   story.delivery — how and how fast it was delivered
//   story.feeling  — where they are now / what it achieved
// The technology lives in `tags` and is shown last, for those who care.
// No invented testimonials or numbers: every figure here is one Harshit
// has given.

// Real, live work for real people and businesses.
const RAW_LIVE_PROJECTS = [
  {
    slug: "shivanji-group",
    metaDescription:
      "Website and custom ERP for Shivanji Group: work orders, workmen, wages and bills for a multi-company group, managed from one dashboard.",
    index: "01",
    name: "Shivanji Group",
    role: "Website + custom ERP",
    tint: "oklch(0.76 0.13 60)",
    slotId: "proj-shivanji",
    image: projShivanjiLgImg.src,
    imageLg: projShivanjiLgImg.src,
    outcome: "A growing group's work orders, workmen and wages, now one click away on a single dashboard.",
    tagline:
      "A website for a growing group of companies, and a custom ERP that puts every work order, workman and wage on one dashboard.",
    detail:
      "Public website for the Shivanji Group of Companies plus a contractor ERP: firms, work orders, workmen, engagements, monthly wages and the dispatch register of bills.",
    story: {
      problem:
        "Shivanji Group runs several businesses, from manpower and security services to infrastructure. On the contracting side, every firm brings its own work orders, every work order needs workmen, and every workman needs to be paid correctly at the end of the month. Keeping all of that straight across registers and spreadsheets took the owner hours, and one missed entry could mean a wrong wage or an unbilled job.",
      solution:
        "We built two things. A clear, professional website that introduces the whole group and each of its companies. And, behind a login, a custom ERP shaped around how the business actually works: add a firm, issue a work order, assign workmen, and the monthly wages and bills follow from what is already recorded. No re-typing, no hunting through sheets.",
      delivery:
        "Built to the client's own written specification, then refined through ten rounds of change requests as the team started using it day to day, each one listened to and delivered. It runs in the cloud, so it works from the office or a phone on site.",
      feeling:
        "What used to be an evening of reconciling registers is now a click on the dashboard. The owner sees every firm, work order and workman in one place, and has a website the group is proud to send clients to.",
    },
    tags: ["Next.js", "React", "PostgreSQL"],
    status: "Live",
    url: "https://www.shivanjigroup.in",
  },
  {
    slug: "mushroom-dmr",
    metaDescription:
      "Mushroom Society of India's website disappeared when its domain expired. We recovered it and relaunched it in 5 days, for a fraction of the market quote.",
    index: "02",
    name: "Mushroom Society of India",
    role: "Lost website, recovered",
    tint: "oklch(0.7 0.1 130)",
    slotId: "proj-mushroom-dmr",
    image: projMushroomDmrLgImg.src,
    imageLg: projMushroomDmrLgImg.src,
    outcome: "An expired domain took the whole website down. It was back online in 5 days.",
    tagline:
      "When an expired domain took a research society's website offline, with no copy of its content anywhere, we brought it back in five days.",
    detail:
      "MSI (est. 1990) publishes Mushroom Research, its peer-reviewed journal, and runs membership for researchers and institutions. After its domain expired and the site disappeared, the content was recovered and relaunched as a fast, mobile-friendly site.",
    story: {
      problem:
        "The Mushroom Society of India publishes a peer-reviewed journal and runs membership for researchers across the country. Its domain expired, the website vanished, and the society had no copy of its content. The quotes it received elsewhere were ₹80,000 to ₹1,00,000, came with long timelines, and expected the society to hand over all of its content again: content it no longer had.",
      solution:
        "We took on the hard part ourselves: finding the old website and bringing it back. The editorial board, the society's history, the journal back volumes and the membership forms were all recovered, then relaunched on a fast, modern site that works properly on a phone and is easy to keep up to date.",
      delivery:
        "Five days, from the first conversation to the society's website being live again, for a fraction of what it had been quoted.",
      feeling:
        "The society was relieved, on every front that had been worrying it: the price, the timeline, and the content it thought was gone for good. Its members and researchers can find the journal and the membership pages again.",
    },
    tags: ["Next.js", "React"],
    status: "Live",
    url: "https://www.themushroomsociety.in",
  },
  {
    slug: "shroomly",
    metaDescription:
      "Shroomly sells mushroom products, publishes guides and consults for farmers. One website and one admin panel now run all of it.",
    index: "03",
    name: "Shroomly",
    role: "Shop, guides & admin",
    tint: "oklch(0.66 0.11 195)",
    slotId: "proj-shroomly",
    image: projShroomlyLgImg.src,
    imageLg: projShroomlyLgImg.src,
    outcome: "A shop, a knowledge centre and a consulting desk, run by the owner from one screen.",
    tagline:
      "A mushroom business that sells, teaches and consults, now run from one website and one admin panel, with no developer on call.",
    detail:
      "Shop, blog and consulting enquiries in one site, with an admin panel for products, stock, orders, posts and leads, and analytics from day one.",
    story: {
      problem:
        "Shroomly does three jobs at once: it sells mushroom products online, publishes guides for growers, and consults for farmers and farmer-producer organisations. Each of those lived in a different place, and the owner had no clear view of where visitors came from or which of them turned into customers.",
      solution:
        "One website that does all three jobs, and one admin panel where the owner manages products, stock, orders, blog posts and consulting leads. Visitor tracking was built in from the start, so every decision about what to sell or write next is based on what people actually do on the site.",
      delivery:
        "22 days from the first discussion to launch. Most of that time went into the admin panel and the tracking, the parts that make the business easier to run every day after launch.",
      feeling:
        "The owner runs the whole business from one screen, without waiting on a developer for every product or post, and knows from day one which pages and channels bring in customers.",
    },
    tags: ["Next.js", "React", "PostgreSQL"],
    status: "Live",
    url: "https://www.shroomly.in",
  },
  {
    slug: "kenzmir",
    metaDescription:
      "Kenzmir brings authentic, hand-made Kashmiri pashmina to customers, with customisation. A website that tells the brand's story and sells with warmth.",
    index: "04",
    name: "Kenzmir",
    role: "Brand website",
    tint: "oklch(0.74 0.09 75)",
    slotId: "proj-kenzmir",
    image: projKenzmirLgImg.src,
    imageLg: projKenzmirLgImg.src,
    outcome: "A new pashmina brand from Kashmir, with a website that feels as hand-made as its shawls.",
    tagline:
      "A new brand bringing authentic Kashmiri pashmina to customers, with a website that tells its story the way the shawls are made: slowly, by hand.",
    detail:
      "Brand website for Kenzmir: the founder's story in six chapters, the craft of pashmina, the collection with customisation, and an archive of the valley.",
    story: {
      problem:
        "Kenzmir was starting out in a market full of shawls that only claim to be pashmina. Its founder, who grew up in London with family roots in Kashmir, had a real story and genuinely hand-made pieces, but no way online to make a customer feel the difference between authentic and ordinary before they buy.",
      solution:
        "Instead of a plain catalogue, we built a website that tells the brand's story: the founder's journey between London and Kashmir in six short chapters, how pashmina is made and by whose hands, the collection itself, and the option to have a piece customised. Every page is written and designed to feel unhurried and warm, like the product.",
      delivery:
        "Designed and built around the founder's own words and photographs, so the brand sounds like the person behind it, not like a template.",
      feeling:
        "Kenzmir launches with a website that does what a sales pitch can't: it earns trust before the first message, and makes customers want to own a piece of Kashmir.",
    },
    tags: ["Next.js", "React"],
    status: "Live",
    url: "https://www.kenzmir.com",
  },
  {
    slug: "airimation",
    metaDescription:
      "Airimation is a drone light-show startup still building its hardware. A show simulator on its website lets investors watch a show before a drone has flown.",
    index: "05",
    name: "Airimation",
    role: "Co-founder & website",
    tint: "oklch(0.76 0.13 60)",
    slotId: "proj-airimation",
    image: projAirimationImg.src,
    imageLg: projAirimationLgImg.src,
    outcome: "A drone-show simulator that lets investors watch a show before a single drone has flown.",
    tagline:
      "A drone light-show startup with no fleet in the sky yet needed investors to see the dream. We put a drone show on its website.",
    detail:
      "Marketing site, a booking funnel for government, festival and wedding shows, and a simulator that lets anyone design a drone show and share it as a link.",
    story: {
      problem:
        "Airimation is an early-stage drone light-show company in New Delhi. Its hardware is still being built, and that left it with a hard question every time it met an investor: how do you sell a show nobody can see yet? Pitch decks and words weren't doing the idea justice.",
      solution:
        "We put the show on the website. Visitors scroll through a drone swarm lifting off and forming shapes in the night sky, and a “Design your show” simulator lets anyone pick a fleet size and formations, watch it play, and send it to whoever else is deciding. Around it sits a clear site with a booking path for government, festival and wedding shows.",
      delivery:
        "13 days from the first discussion to launch, simulator included, and it runs smoothly on an ordinary phone, not just a fast laptop.",
      feeling:
        "The simulator has become a central part of how Airimation pitches: investors now watch a show the company designed instead of imagining one.",
    },
    tags: ["Next.js", "React", "Node.js"],
    status: "Live",
    url: "https://airimation.in",
  },
  {
    slug: "qareeb",
    metaDescription:
      "Qareeb shows the nearest masjids and the jamaat time each one really keeps. Built for a friend who travels for work; now a website and Android app.",
    index: "06",
    name: "Qareeb",
    role: "Website + Android app",
    tint: "oklch(0.7 0.1 150)",
    slotId: "proj-qareeb",
    image: projQareebLgImg.src,
    imageLg: projQareebLgImg.src,
    outcome: "Find the nearest masjid and its real jamaat time, wherever work takes you.",
    tagline:
      "Built for a friend who travels for work and kept missing jamaat in unfamiliar areas: the nearest masjids, and the time each one actually prays.",
    detail:
      "A directory of masjids with location, distance and each masjid's own jamaat timings, starting with Lucknow. Available as a website and an Android app, in English, Hindi and Urdu.",
    story: {
      problem:
        "A friend's work keeps him on the move, in a different part of the city most days. Every time namaz came around, he faced the same two questions: which masjid is closest, and when does its jamaat actually start? Prayer-time apps give calculated times, but every masjid keeps its own, and asking around wasted the few minutes he had.",
      solution:
        "Qareeb answers both questions at a glance. It shows the masjids nearest to you, how far each one is, and the jamaat time that masjid really keeps, with directions one tap away. What started as help for one friend became something for everyone in the same situation: a website and an Android app, in English, Hindi and Urdu.",
      delivery:
        "Launched for Lucknow first, as a fast website and an Android app on the Play Store, so it works on whatever phone people already carry.",
      feeling:
        "Our friend no longer has to guess or ask around between meetings, and anyone new to an area can find a nearby jamaat in seconds.",
    },
    tags: ["Next.js", "React", "Android"],
    status: "Live",
    url: "https://www.qareebsalah.com",
  },
];

export const LIVE_PROJECTS = RAW_LIVE_PROJECTS.map((p, i) => ({ ...p, delay: i * 80 }));

// Products, ready-made packages and demos: real, working builds, framed
// honestly as our own work or as demos rather than paid client engagements.
const RAW_TEMPLATE_PROJECTS = [
  {
    slug: "oms",
    metaDescription:
      "A QR table-ordering system for restaurants and cafés: guests scan, order from their phone, and the kitchen sees it instantly. No app to download.",
    index: "01",
    name: "Restaurant QR Ordering",
    role: "Ready-made package",
    tint: "oklch(0.76 0.13 60)",
    slotId: "proj-oms",
    image: projOmsLgImg.src,
    imageLg: projOmsLgImg.src,
    outcome: "Guests scan, order and ask for the bill from the table. The kitchen sees it the same second.",
    tagline:
      "Guests scan a QR code at the table, order from their phone, and the order lands on the kitchen screen instantly. No app, no waiting to be noticed.",
    detail:
      "Each table gets its own QR code. Orders go straight to a live kitchen board; guests can see their bill and ask for it from the table; the owner sees the day's orders and revenue on a dashboard.",
    story: {
      problem:
        "In a busy restaurant, guests wait to be noticed, waiters run between tables and the kitchen, and orders get misheard or forgotten. On a full night, that is lost time, lost orders and unhappy tables.",
      solution:
        "We built a ready-to-use ordering system for restaurants and cafés. Each table gets a QR code; guests browse the menu on their own phone and order in a tap. The kitchen sees every order on a large, easy-to-read screen showing how long each table has been waiting, and guests ask for the bill from the table when they're ready.",
      delivery:
        "Ready to set up for a restaurant in days: your menu, your tables, your QR codes, printed and placed.",
      feeling:
        "Fewer trips to the kitchen, no misheard orders, faster table turns, and an owner who can see the day's orders and revenue at a glance.",
    },
    tags: ["Next.js", "Prisma"],
    status: "Ready to set up",
    url: null,
  },
  {
    slug: "clinic-template",
    metaDescription:
      "A clinic booking website: patients request appointments any time, and the clinic's details live in one place so it can be set up for a new clinic in a day.",
    index: "02",
    name: "Clinic Booking Website",
    role: "Ready-made package",
    tint: "oklch(0.7 0.1 130)",
    slotId: "proj-clinic-template",
    image: projClinicTemplateLgImg.src,
    imageLg: projClinicTemplateLgImg.src,
    outcome: "Patients book appointments any time, even when the front desk is closed.",
    tagline:
      "A clinic website where patients can request appointments at any hour, ready to be set up for a new dental clinic, salon or practice in a day.",
    detail:
      "Services, doctors, hours, location and an appointment-request flow, with every business detail in one place so a new clinic can go live quickly.",
    story: {
      problem:
        "Most small clinics take bookings by phone, and only while the front desk is open. Missed calls become missed patients, and people searching at night book with whichever clinic lets them.",
      solution:
        "A clean clinic website with services, doctors, hours and location, and a simple appointment request that patients can send any time. All of a clinic's details live in one place, so it can be set up for a new clinic without starting from scratch.",
      delivery: "Set up for a new clinic, salon or consultant in about a day.",
      feeling: "Appointments arrive overnight and on Sundays, and the front desk starts each morning with bookings already waiting.",
    },
    tags: ["Next.js", "Tailwind", "PostgreSQL"],
    status: "Ready to set up",
    url: null,
  },
  {
    slug: "careasy",
    metaDescription:
      "A used-car listings site where buyers compare cars and enquire on WhatsApp in one tap, built as a demo for a used-car dealer.",
    index: "03",
    name: "CarEasy",
    role: "Demo for a dealer",
    tint: "oklch(0.76 0.13 60)",
    slotId: "proj-careasy",
    image: projCareasyLgImg.src,
    imageLg: projCareasyLgImg.src,
    outcome: "Buyers browse, compare and message the dealer on WhatsApp in one tap.",
    tagline:
      "A used-car dealer was losing buyers to slow contact forms. We showed him a site where buyers compare cars and reach him on WhatsApp in one tap.",
    detail:
      "Listings, side-by-side comparison and a WhatsApp-first enquiry flow, built as a demo for a used-car dealer.",
    story: {
      problem:
        "A used-car dealer had interested buyers filling in contact forms, waiting, and buying elsewhere before anyone got back to them.",
      solution:
        "We built him a demo of what his site could be: browsable listings, side-by-side comparison, and a WhatsApp button on every car, because that's where buyers actually want to talk.",
      delivery: "Built as a working demo for the dealer to try on his own phone before deciding.",
      feeling: "The same pattern fits any business that lives on listings and quick enquiries: property, rentals, classifieds.",
    },
    tags: ["Next.js", "React"],
    status: "Demo",
    url: "https://careasy-tau.vercel.app/",
  },
  {
    slug: "chaal-tracker",
    metaDescription:
      "A poker night with no chips: a web app built in two hours on a trip that tracks the pot live for everyone at the table and settles up at the end.",
    index: "04",
    name: "Chaal Tracker",
    role: "Built for friends",
    tint: "oklch(0.66 0.11 195)",
    slotId: "proj-chaal",
    image: projChaalLgImg.src,
    imageLg: projChaalLgImg.src,
    outcome: "A poker night with no chips, saved by an app built in two hours.",
    tagline:
      "A dorm full of people on a trip, a deck of cards, and no chips. Two hours later, the game was on.",
    detail:
      "One person hosts a game, everyone sees the pot update live, and it works out who owes whom at the end. Opens in any browser.",
    story: {
      problem:
        "On a trip, a group staying in a shared dorm wanted to play poker. There were cards but no chips, and paper slips and mental maths fell apart at the first argument about who bet what.",
      solution:
        "A small web app: one person hosts, everyone sees the pot update live on their own phone, and at the end it settles who owes whom. Nothing to install.",
      delivery: "About two hours, on the trip itself. We played on it that night.",
      feeling:
        "A game night that would have fizzled out went on for hours. It's a small story with a business lesson: the first useful version of most software is tiny.",
    },
    tags: ["React", "TypeScript"],
    status: "Live demo",
    url: "https://chaal-tracker.vercel.app/",
  },
  {
    slug: "handyrecorder",
    metaDescription:
      "HandyRecorder is a lightweight iPhone app: double-tap the back of the phone to start recording, even from the lock screen. Every recording neatly saved.",
    index: "05",
    name: "HandyRecorder",
    role: "iPhone app",
    tint: "oklch(0.7 0.15 25)",
    slotId: "proj-handyrecorder",
    image: projHandyRecorderLgImg.src,
    imageLg: projHandyRecorderLgImg.src,
    outcome: "Double-tap the back of your iPhone and it's recording, even from the lock screen.",
    tagline:
      "The moment you need to record is never the moment you have time to unlock, find an app and press a button. So we made it a double-tap.",
    detail:
      "A lightweight iOS app: a double-tap on the back of the iPhone starts or stops recording, it keeps going in the background, and every recording is saved, named and easy to share.",
    story: {
      problem:
        "A thought you need to capture, a conversation you'll want to remember, a meeting that starts without warning: by the time you've unlocked the phone, found the recorder and pressed the button, the moment has often passed.",
      solution:
        "HandyRecorder turns recording into a gesture. Double-tap the back of the iPhone and it starts, even from the lock screen or inside another app, with a gentle buzz to confirm. It keeps recording in the background, shows a stop button on the lock screen, and files every recording so it's easy to find, rename or share later.",
      delivery: "A lightweight native iPhone app with nothing to set up beyond a one-time shortcut, guided inside the app.",
      feeling: "The mic is always one tap away, without ever having to look at the screen.",
    },
    tags: ["Swift", "SwiftUI", "iOS"],
    status: "iPhone app",
    url: null,
  },
];

export const TEMPLATE_PROJECTS = RAW_TEMPLATE_PROJECTS.map((t, i) => ({ ...t, delay: i * 70 }));
