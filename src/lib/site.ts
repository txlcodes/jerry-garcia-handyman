export const site = {
  name: "Jerry Garcia's Handyman Services",
  shortName: "Garcia's Handyman",
  phone: "(775) 555-0100", // TODO: real phone number needed — not found on Facebook/Nextdoor, placeholder only
  phoneHref: "tel:+17755550100",
  email: "info@jerrygarciahandyman.com", // placeholder — confirm with client
  address: "Reno & Sparks, NV", // mobile handyman, no fixed storefront
  mapsHref: "https://maps.google.com/?q=Reno+Sparks+NV",
  hours: "Call ahead to confirm today's hours",
  tagline: "Proudly serving the Reno & Sparks, NV area — currently booking new projects.",
  serving: "General home repairs, drywall, painting & fixture installs for Reno & Sparks, NV",
  city: "Reno",
  region: "Sparks", // broader service region, used in narrative copy
  license: "", // e.g. "Lic. #1043718" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Reliable Repairs · Fair Prices",
  },

  // ── Header strip ─────────────────────────────────────────────────────
  headerTag: "Reno & Sparks' trusted handyman — proudly booking new projects",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "General home repairs, drywall, painting, fixture installs and small remodels for homeowners across Reno and Sparks, NV — well-reviewed by neighbors, currently booking new projects.",
  footerVisitLine: "Mobile service — we come to you across Reno & Sparks",
  footerAreaSuffix: "and surrounding Washoe County, Nevada communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Got a project on the list?",
  ctaHeadingAccent: "Let's get it done.",
  ctaSub:
    "Call, text, or send a message with what you need fixed or built — we'll get back to you with a straight answer and a fair quote.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Jerry Garcia's Handyman Services. What do you need help with?",
    quick: [
      { key: "quote", label: "🔧 Get a repair quote" },
      { key: "schedule", label: "📅 Schedule a project" },
      { key: "services", label: "🛠️ What do you do?" },
      { key: "areas", label: "📍 Do you serve my area?" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Repair quote",
      schedule: "Schedule a project",
      services: "General question",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's the project — a repair, an install, or something bigger?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Jerry Garcia's Handyman Services | Reno & Sparks, NV Handyman",
      description:
        "Jerry Garcia's Handyman Services handles general home repairs, drywall, painting, fixture installs and small remodels across Reno & Sparks, NV. Well-reviewed by neighbors — currently booking new projects.",
      keywords: [
        "handyman Reno NV",
        "handyman Sparks NV",
        "home repair Reno",
        "drywall repair Reno NV",
        "painting handyman Sparks NV",
        "fixture installation Reno",
        "small remodel Reno Sparks",
        "local handyman Washoe County",
      ],
    },
    services: {
      title: "Services | Jerry Garcia's Handyman Services — Reno & Sparks, NV",
      description:
        "Drywall repair, painting, fixture installs, small remodels and general home repairs across Reno & Sparks, NV. Reach out for a straight quote.",
    },
    contact: {
      title: "Contact | Jerry Garcia's Handyman Services — Reno & Sparks, NV",
      description:
        "Call or send a message to schedule your next home repair or project with Jerry Garcia's Handyman Services, serving Reno & Sparks, NV.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61581782954066", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Reno+Sparks+NV", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "General Home Repairs",
  "Drywall Repair",
  "Painting",
  "Fixture Installation",
  "Small Remodel",
  "Punch List / Multiple Items",
  "Something Else",
];
export const contactFormButtonLabel = "Request a Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "General Repairs", icon: "wrench" },
  { label: "Drywall & Painting", icon: "paintroller" },
  { label: "Fixture Installs", icon: "showerhead" },
  { label: "Small Remodels", icon: "gauge" },
];

// "Tired of…" pain points
export const painPoints = [
  "Calling handyman after handyman and hearing nothing back",
  "A one-man job that turns into a two-week wait",
  "Sloppy drywall patches you can still see under paint",
  "A punch list that never gets shorter",
  "Getting quoted one price and billed another",
  "Hiring someone with no reviews and hoping for the best",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Well-Reviewed Locally",
    desc: "16 favorable neighbor recommendations on Nextdoor in Sparks, NV — real feedback from people in your own neighborhood, not anonymous stars.",
  },
  {
    icon: "handshake",
    title: "Straight Quotes, No Games",
    desc: "You'll know what a job costs before it starts. No padded invoices, no surprise line items when it's done.",
  },
  {
    icon: "paintroller",
    title: "Small Jobs Welcome",
    desc: "One loose fixture or a whole punch list — no project is too small to call about.",
  },
  {
    icon: "warehouse",
    title: "Local, Not a Franchise",
    desc: "A hands-on handyman serving Reno & Sparks directly — you talk to the person doing the work.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "A real quote before any work begins",
  "Clean, careful work on drywall, paint and fixtures",
  "Straight answers about timeline and cost",
  "Someone who shows up when they say they will",
  "Residential jobs big and small, done right",
];

// Honest trust strip
export const trustBadges = [
  "Well-Reviewed on Nextdoor",
  "Upfront Pricing",
  "Reno & Sparks Local",
  "Residential Repairs",
  "Small Jobs Welcome",
  "Currently Booking",
];

// What We Do (image cards)
export const services = [
  {
    title: "General Home Repairs",
    desc: "From a squeaky door to a growing list of small fixes — the everyday repairs that keep piling up, handled in one visit.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Drywall Repair",
    desc: "Holes, cracks and water-damaged patches sanded, patched and blended in so you can't tell where the damage was.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Painting",
    desc: "Interior and exterior painting, touch-ups and full rooms — clean lines and a finish that lasts.",
    img: "/images/faucet.jpg",
  },
  {
    title: "Fixture Installation",
    desc: "Faucets, light fixtures, ceiling fans, shelving and hardware installed cleanly and securely.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Small Remodels",
    desc: "Bathroom refreshes, kitchen updates and small room makeovers — planned and finished without the big-contractor price tag.",
    img: "/images/commercial.jpg",
  },
  {
    title: "Punch Lists & Odd Jobs",
    desc: "Got a list that's been sitting for months? Send it over — we'll knock it out in as few visits as possible.",
    img: "/images/tools.jpg",
  },
];

export const reasons = [
  {
    title: "16 Favorable Neighbor Recommendations",
    desc: "Reviewed and recommended by real neighbors in Sparks, NV on Nextdoor — the kind of trust you can't fake.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before we start. No surprise numbers once the work is underway.",
  },
  {
    title: "No Job Too Small",
    desc: "One fixture, one wall, or a full punch list — every project gets the same attention to detail.",
  },
  {
    title: "Hometown, Hands-On",
    desc: "A local handyman serving Reno & Sparks directly — straight answers and fair prices, every visit.",
  },
];

export const steps = [
  {
    title: "Reach Out",
    desc: "Call, text, or send a message with what needs fixing, painting or installed — even a photo helps.",
  },
  {
    title: "Get a Straight Quote",
    desc: "We'll talk through the job and give you a clear price before any work begins.",
  },
  {
    title: "Schedule the Visit",
    desc: "Pick a time that works — we'll confirm and show up ready to go.",
  },
  {
    title: "The Work Gets Done Right",
    desc: "Careful, clean work on repairs, painting, fixtures or your small remodel.",
  },
  {
    title: "Cross It Off the List",
    desc: "One less thing to worry about — and a handyman you can call again next time.",
  },
];

// Placeholder testimonials — confirm real reviews with client before publishing widely
export const testimonials = [
  {
    name: "Sparks Homeowner", // placeholder — confirm real name/review with client
    area: "Sparks, NV",
    text: "Patched up our drywall and repainted a whole room — you'd never know there was damage there. Showed up on time and cleaned up after.",
  },
  {
    name: "Reno Homeowner", // placeholder — confirm real name/review with client
    area: "Reno, NV",
    text: "Had a running list of little repairs that kept getting put off. Jerry knocked out the whole thing in one visit, fair price, no runaround.",
  },
  {
    name: "Washoe County Homeowner", // placeholder — confirm real name/review with client
    area: "Washoe County, NV",
    text: "Installed new fixtures throughout the house and everything's solid. Easy to reach and easy to work with.",
  },
];

export const areas = [
  "Reno",
  "Sparks",
  "Spanish Springs",
  "Sun Valley",
  "Cold Springs",
  "Verdi",
  "Washoe Valley",
  "Damonte Ranch",
  "Somersett",
  "North Valleys",
  "Wadsworth",
  "Truckee Meadows",
];

export const faqs = [
  {
    q: "What areas do you serve?",
    a: "We serve Reno and Sparks, NV and the surrounding Washoe County area, including Spanish Springs, Sun Valley, Cold Springs and more. Not sure if you're in range? Just ask.",
  },
  {
    q: "What kind of jobs do you take on?",
    a: "General home repairs, drywall patching, interior and exterior painting, fixture installation and small remodels. If it's on your list, send it over and we'll let you know.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Yes. You'll get a clear quote before any repair, install or project begins — no surprise numbers once the work is underway.",
  },
  {
    q: "How fast can you get to my project?",
    a: "It depends on the current schedule — we're currently booking new projects, so reach out and we'll give you a real timeline, not a runaround.",
  },
  {
    q: "Is there a job that's too small to call about?",
    a: "No. One loose fixture, a single wall patch, or a whole punch list — every job gets the same attention.",
  },
  {
    q: "Are you insured?",
    a: "Give us a call and we're happy to walk through our coverage and any documentation you need for your project.",
  },
  {
    q: "Do you handle painting as well as repairs?",
    a: "Yes — interior and exterior painting, touch-ups and full rooms, alongside drywall repair, fixture installs and general handyman work.",
  },
  {
    q: "How do I get started?",
    a: "Call, text, or send a message through the contact form with what you need done. We'll follow up to schedule a quote.",
  },
];

export const gallery = [
  { img: "/images/repair-plumber.jpg", title: "General home repairs" },
  { img: "/images/fixtures.jpg", title: "Drywall repair" },
  { img: "/images/faucet.jpg", title: "Painting" },
  { img: "/images/pipes.jpg", title: "Fixture installation" },
  { img: "/images/commercial.jpg", title: "Small remodels" },
  { img: "/images/tools.jpg", title: "Punch lists & odd jobs" },
  { img: "/images/home.jpg", title: "Homes across Reno & Sparks" },
  { img: "/images/fittings.jpg", title: "Careful, quality work" },
];
