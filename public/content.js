/* All the words on the site live here. Edit this file to change text,
   add a project or a product; index.html draws everything from it. */
window.SITE = {
  email: "abhishek@sageandstone.in",

  studio: {
    statement: ["Most software is built to launch.", "Ours is built to keep ", "running", "."],
    lead: "Sage & Stone is a founder-led software studio. We build the websites, CRMs, apps and AI agents that small and growing teams run on every day.",
    body: "A small team, led by the founder, designs it, builds it and stays on after launch. No account managers, no hand-offs, no filler features. Just software that does its job, led by someone who has spent seven years keeping production systems up."
  },

  services: [
    { name: "CRMs and internal tools", text: "Leads, customers, follow-ups and the owner's numbers in one place, shaped around how your team already sells and serves.", from: "From ₹60,000" },
    { name: "Websites", text: "Fast, clear sites that explain what you do in seconds and turn visitors into enquiries and bookings.", from: "From ₹25,000" },
    { name: "Mobile apps", text: "iOS and Android apps taken all the way to the store, with subscriptions, payments and Apple Health where you need them.", from: "From ₹1,50,000" },
    { name: "AI agents", text: "Agents that read orders, enquiries or alerts, do the routine part and hand a person what needs a decision.", url: "/ai-agents", from: "From ₹15,000 per workflow" },
    { name: "Monitoring and support", text: "Alerts, fixes and clear incident reports after launch, 24/7. Urgent issues, like a site or app being down or an automation breaking, get a reply within 4 hours, any day of the week. Other requests get a reply within one working day. The first 30 days after launch are included.", from: "Then from ₹5,000 a month" }
  ],

  /* Each item shows either a real screenshot (img, in a browser frame) or a drawing (art: crm, booking, lms, phone, chart, agent, saving). */
  work: [
    { name: "Upright", what: "iOS app", text: "A POTS stand-test and symptom tracker with a doctor-ready report, live on the App Store.", img: "img/upright-store.jpg", bg: "#dcebe2", url: "https://apps.apple.com/in/app/upright-pots-tracker/id6787160633" },
    { name: "CODENAME", what: "Store", text: "A made-to-order store for leather flying jackets, with Razorpay checkout and automatic booking references.", img: "img/codename.jpg", bg: "#2a2219", url: "https://codename.co.in" },
    { name: "Quiet Escape", what: "Booking site", text: "A direct-booking site for boutique stays in Faridabad and Dehradun, with live nightly pricing, booking requests and a staff sign-in.", img: "img/quietescape.jpg", bg: "#1a1512", url: "https://quietescape.in" },
    { name: "Paavani Medical Centre", what: "Booking system", text: "Online booking with WhatsApp confirmations, replacing phone bookings for 200+ patients a month.", art: "booking", bg: "#e4ece6", url: "" },
    { name: "Edscape", what: "Learning platform", text: "Courses, assessments and instructor dashboards for several schools.", art: "lms", bg: "#ebe7f3", url: "" }
  ],

  products: [
    { name: "Upright", status: "Live on the App Store", text: "POTS stand test and symptom tracker with a doctor report.", link: "https://apps.apple.com/in/app/upright-pots-tracker/id6787160633" },
    { name: "PawPortal", status: "Live", text: "Front-desk software for vet clinics.", link: "https://pawportal-production.vercel.app/auth/login" },
    { name: "CODENAME", status: "Live", text: "Hand-finished leather flying jackets with your callsign.", link: "https://codename.co.in" },
    { name: "ChatKhata", status: "Coming soon", text: "An order book for sellers who take orders on WhatsApp.", link: "" }
  ],

  /* PRTG list prices per month (sensors, US$), from paessler.com/pricing on 19 Dec 2026,
     and the planned flat plans. Same numbers as the full calculator. */
  prtg: [[500, 200], [1000, 358], [2500, 742], [5000, 1300], [10000, 1642]],
  plans: [{ n: "Starter", max: 100, p: 99 }, { n: "Team", max: 300, p: 249 }, { n: "Scale", max: 1000, p: 599 }],
  calculatorUrl: "/prtg-exit-calculator",
  /* Web app address of the Google Apps Script that saves waitlist sign-ups
     (see waitlist/README.md). Leave empty and the form says it isn't open yet. */
  waitlistUrl: "https://script.google.com/macros/s/AKfycbxVDXIwExdyfcoFIg8zLXIQjVyeZ5GJJfatriu3BTRZbHhasCgs3nc25Db3_iA8eBjR2Q/exec",

  steps: [
    { tag: "Listen", name: "Understand", text: "How your team works today, and what the software has to change." },
    { tag: "Agree", name: "Plan", text: "Scope, screens and a price you sign off before any code is written." },
    { tag: "Make", name: "Build", text: "Working software every week, so there's never a big reveal at the end." },
    { tag: "Keep", name: "Run", text: "Monitoring, alerts and fixes after launch, led by someone who has run on-call for years." }
  ],

  founder: {
    name: "Abhishek Singh",
    role: "Founder",
    bio: "Seven years running production systems for enterprise healthcare and cloud platforms taught me what breaks and why. I lead a small team that builds every Sage & Stone project, and we stay on after it goes live.",
    photo: "", /* leave empty to show the brand graphic */
    links: [["GitHub", "https://github.com/abhi310395"], ["X", "https://x.com/abhibuildsit"]]
  }
};
