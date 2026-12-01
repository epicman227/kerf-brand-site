// Page content for the Kerf site. One page. Source: the approved brief on KERA-477 (STRAT-6):
// "Positioning brief v2" and "Website rewrite plan", look locked to D v2 Rings (KERA-524).
// Rules: no invented testimonials, numbers or logos. No "coming soon", "planned" or "beta" on a feature.
// QuoteIQ is the only CRM named (beta is QuoteIQ only). No substitute label. No price in this file: the
// cost and founding blocks come from src/pricing.local.js, which is not committed (see build.mjs).

// PLACEHOLDER: Connor has not supplied the real booking link. Replace this one value.
// Not a working calendar. Nothing books itself until it is replaced.
export const BOOK_URL = "https://calendly.com/kerf-placeholder/20-minute-look";
export const BOOK_IS_PLACEHOLDER = true;

// Form handler stub. src/form.js validates and posts here. functions/api/lead.js stores the lead
// and sends nothing to anyone. Without a LEADS binding it answers 503 and the form shows its error.
export const FORM_ENDPOINT = "/api/lead";
export const INVITE_ENDPOINT = "/api/invite-stub"; // local stub only (serve.mjs). No production function exists for it.

// Hero teaser cut. null until the Video Producer's file exists. While null, the hero shows the
// poster built in the page. Set { src, poster } and the hero plays muted, looped, inline.
export const HERO_VIDEO = null;

export const TREE = {
  key: "tree",
  title: "Kerf. The operating system for a tree company.",
  description:
    "The board, the follow-up in your voice, the report, and the growth around the work. Kerf runs on Quo, works with the CRM you have, and you tap before anything goes out.",
  tagline: "Your business follows through with Kerf.",
  eyebrow: "For tree care companies",
  headline: ["The operating system", "for a tree company."],
  sub: "The board, the follow-up in your voice, the report, and the growth around the work. It runs on Quo. You tap before anything goes out.",
  suite: {
    eyebrow: "The suite",
    heading: "One place for the work.",
    lead: "Who to call, what to send, what the week paid, and the growth around the work.",
    groups: [
      ["Core", [
        ["Board", "Every call, text, form, and estimate lands in one place, with a score, so you know who to call first."],
        ["Drafts", "The next text is written in your voice. You send, edit, or skip. Nothing goes out until you tap."],
        ["Follow-up", "An open estimate gets a follow-up. After the job, a review ask, then a referral ask. Each one waits for your tap."],
        ["Report", "Leads, how fast you replied, estimates, jobs won, and what each source paid."],
        ["Business health", "How the shop is doing, in one view."],
        ["Analytics", "The same numbers as the report and business health. One place, not a second app."],
      ]],
      ["Growth", [
        ["Neighbors", "A postcard to the homes around a job you already did, in Douglas, Arapahoe, and Jefferson counties. You tap before it mails."],
        ["Social", "Review replies and posts, in your voice. You tap before they go."],
        ["Ads", "Campaigns drafted for the work you do. You confirm before they run."],
        ["Growth", "Where you rank, and a clear list of site fixes. You apply the fixes."],
        ["Scouts", "People already asking for tree work, with a draft you can post. Kerf does not post it for you."],
        ["Referrals", "Kerf tracks a referral and queues the reward for your tap. It does not pay the reward."],
      ]],
    ],
  },
  quo: {
    eyebrow: "Quo",
    heading: "Kerf runs on Quo.",
    body: [
      "Kerf is not a phone system. Your customers call the Quo number. Quo is what puts the call and the text on the board.",
      "If you want an assistant to pick up, that is Quo's own AI, Sona. Kerf does not turn it on. Kerf drafts the follow-up in your voice, and nothing goes out until you tap.",
      "If Quo is disconnected, the board stops getting new calls and texts, and Kerf stops sending. Your Quo app keeps working.",
    ],
    two: "You pay Quo for the phone. You pay Kerf for the system. They are two bills.",
  },
  crm: {
    eyebrow: "The CRM you have",
    heading: "You keep estimating where you do now.",
    body: "Kerf does not replace your CRM. It works with QuoteIQ. Moving a card on the board does not write back to the CRM and does not send anything.",
    names: ["QuoteIQ"],
  },
  week: {
    eyebrow: "How a week works",
    heading: "It lands on the board. You tap. The report shows where the money came from.",
    steps: [
      ["It lands", "A call, a text, a form, or an estimate shows up on the board with a score."],
      ["You tap", "The same tap covers a postcard, a reply, or an ad. Send, edit, or skip."],
      ["You see the money", "The report shows which source paid, by the job."],
    ],
    note: "Approval first. Nothing goes to a customer without your tap.",
  },
  faq: {
    eyebrow: "Questions",
    heading: "Plain answers.",
    items: [
      ["Do I have to use Quo?", ["Yes. Kerf runs on Quo. It does not connect to another phone system."]],
      ["Does Kerf answer the phone?", ["No. Quo's AI can, if you turn that on in Quo. Kerf makes sure the lead does not go cold after that. A missed call can leave a text draft. You tap before it goes."]],
      ["Does Kerf text my customers by itself?", ["Not at the start. You get Send, Edit, or Skip. Undo holds a send for 5 seconds. A message type can send itself only after you have sent 50 of that type with no edits and you turn that on. You can turn it back."]],
      ["Can I keep my number?", [
        "Yes. Move the business number customers already call onto Quo. Kerf does not move it. Quo does.",
        "If that move is not done, forward the number to a Quo number. Calls still come in, and Kerf still gets them. Forwarding is the fallback.",
        "A personal cell can stay personal. Kerf will not ask you to move it. You can forward missed calls from it instead.",
      ]],
      ["What CRM do I need?", ["The one you estimate in now. Kerf does not replace it. Kerf works with QuoteIQ. You keep estimating there. Moving a card does not write back and does not send."]],
      ["What will I see on a call?", ["North Fork Arbor Care, a made-up company. Not your books. Nothing is sent while we look."]],
      ["Is there an app store app?", ["No. It is the phone browser. Add to Home Screen."]],
    ],
  },
  // Three step walkthrough strip (KERA-576). Captures of the KERA-526 Rings build on the North Fork seed,
  // made-up company, dark default. Each step has a 390 wide and a 1440 wide capture in walkthrough/.
  walkthrough: {
    eyebrow: "See it",
    heading: "Three screens. One week of work.",
    lead: "North Fork Arbor Care is a made-up company. These are screens from the Kerf demo, not a real customer.",
    steps: [
      { file: "board", title: "It lands on the board", body: "Calls, texts, and estimates sit on one board with a score. Who to call next is at the top.", alt: "The Kerf pipeline board for North Fork Arbor Care, with a short list of who to call next and deals by stage." },
      { file: "draft", title: "You tap", body: "The next text is drafted in your voice. You send it, edit it, or skip it.", alt: "A Kerf inbox card with a customer message, a drafted reply, and the Send, Edit and Skip buttons." },
      { file: "report", title: "You see where it came from", body: "The report shows your funnel and what each source paid.", alt: "The Kerf reports page with call and estimate alerts above a funnel from lead to won." },
    ],
  },
  screens: [],
  close: {
    heading: "Reply for a 20 minute look.",
    sub: "We show you Kerf on a made-up company, North Fork Arbor Care. No real customer data is on screen.",
    ask: "Book 20 minutes",
  },
  form: {
    note: "Or leave your details and we will reach out.",
    success: "Got it. We will be in touch.",
    failure: "That did not go through. Please try again in a minute.",
    systems: ["QuoteIQ", "Something else"],
  },
  teaser: {
    eyebrow: "Pricing and founding customers",
    heading: "See the plan, or be one of the first few.",
    body: "How Kerf is priced, next to the phone bill. And what the first 3 to 5 companies get.",
    links: [["Pricing", "pricing.html"], ["Founding customers", "founding.html"]],
  },
  footer: "Kerf. Built by an arborist, for arborists.",
};

// Pricing explainer, DRAFT (KERA-884, from docs/seo/launch-pages/pricing-explainer.md, KERA-877).
// No dollar figure in this file. The accepted beta prices live in src/pricing.local.js (gitignored) and
// appear only in the dist-draft build. Anything not in Connor's 2026-11-20 acceptance is marked TBD.
export const PRICING = {
  file: "pricing",
  title: "What the founding beta costs | Kerf",
  description: "Draft prices for a tree company already on QuoteIQ and Quo. Setup and monthly are marked DRAFT. Open items are marked TBD. Nothing is charged from this page.",
  eyebrow: "Pricing",
  heading: "What the founding beta costs",
  sub: "For one owner of a tree company with 1 to 5 trucks, already estimating in QuoteIQ, already on Quo.",
  tagline: "Your business follows through with Kerf.",
  pendingNote: "Pricing is being finalized.",
  publicSub: "Pricing is being finalized. Write to us for a 20 minute look and we will talk it through.",
  draftBanner: "These prices are DRAFT. Accepted for a demo call and the sales deck. Not approved for the public site.",
  foundingHeading: "Founding customers",
  foundingLead: "The first 3 to 5 companies. Whether a slot is still open: TBD. This page does not promise one.",
  founding: [
    ["Setup waived", "Setup is waived for this group. The regular setup fee is in the DRAFT block."],
    ["Same monthly price", "The same monthly price stands after the founding group. This is not a standing discount."],
    ["Month to month", "During the beta. No hold period, no notice period, and no prepaid year. No refund guarantee."],
    ["Quo is not waived", "You still pay Quo for the phone. Kerf does not resell Quo. The Quo plan price on this page: TBD."],
  ],
  foundingNote: "In return: a case study you can publish later, and a short weekly note on what broke. The case study does not promise a result.",
  draftPricesHeading: "DRAFT prices",
  draftPricesNote: "Accepted for a demo call and the sales deck. Not approved for the public site.",
  includedHeading: "What the monthly price includes",
  included: [
    "The scored board. Leads and estimates from QuoteIQ, and calls and texts from Quo, with a score and a next action",
    "Drafts in your voice. You send, edit, or skip. At the start, nothing goes out until you tap",
    "Undo holds a send for 5 seconds. A message type can send itself later only after 50 sends of that type with no edit, and only after you turn that type on in Rules. You can turn it back. Settings can stop all texts and emails to customers",
    "Estimate follow-up, as a draft for that tap. Kerf does not book the visit for you",
    "A review ask, as a draft, with no link in it",
    "Referral drafts. A referral can be tracked, and the reward is queued for a tap. That tap does not pay anyone",
    "The report on the screen, including where the work came from. Kerf does not email a weekly report",
    "The app on your phone's home screen, from the phone browser. There is no App Store app and no Play Store app",
  ],
  recordNote: "QuoteIQ stays the record for the customer and the estimate. Kerf does not replace it. Moving a card does not write the estimate back, and it does not send a message.",
  notIncludedHeading: "What is not in the founding month",
  notIncluded: [
    "Answering the phone",
    "Replacing QuoteIQ. This beta reads QuoteIQ. This page does not name another connection, and it does not give a date",
    "Reading a spreadsheet",
    "Neighbors, Social, Scouts, Ads, and Growth. Each one is a separate yes after the first report on the screen, and only where that part can run. Not on day one",
  ],
  shopHeading: "If a second person taps approvals",
  shopLead: "It is here because the accepted price includes it, for a shop that asks.",
  shop: [
    "Same month to month term. No refund guarantee",
    "It is the first price, plus a second person who can tap",
    "One of Neighbors or Social can be turned on after the first report, their choice, and not on day one",
  ],
  shopNote: "A neighbor card goes only on a tap, and only where the address data can address a card. This page does not name a county. A hosted social post uses a photo you upload. A third price, a prepaid year, and a per-seat price are not in the acceptance.",
  openHeading: "Still open",
  open: [
    "Public page: TBD. These prices stay off the live site until Connor approves the landing page copy",
    "Quo plan price: TBD",
    "A side-by-side with other software prices: TBD",
    "A comparison with the cost of a missed job: TBD. No figure was approved for a page",
    "Booking link: TBD",
  ],
  quoHeading: "Quo, required",
  quoBody: "Kerf runs on Quo. Kerf is not the phone. Kerf does not move your number. After a missed call, Kerf can leave a text draft. You tap before it goes.",
  lookHeading: "The look, and the next step",
  lookBody: [
    "The look is North Fork Arbor Care, a made-up company. Nothing is sent while you look. Send is off on that look.",
    "If you fit, the next step is a setup call. The booking link is TBD. You connect QuoteIQ and Quo. Kerf goes on the phone's home screen. No card on that call. No go-live date on that call.",
  ],
  more: "Questions about the plan? Reply for a look and ask in person.",
};

export const FOUNDING_PAGE = {
  file: "founding",
  title: "Kerf. Founding customers.",
  description: "The first few tree companies to run on Kerf. What you get, what we ask, and who it fits.",
  eyebrow: "Founding customers",
  heading: "Be one of the first few.",
  sub: "We are taking the first 3 to 5 tree companies. You get Kerf on better terms. We get your honest notes.",
  getHeading: "What you get",
  get: [
    ["No setup fee", "The first 3 to 5 companies skip the setup fee."],
    ["Same monthly price", "The monthly price stays the same."],
    ["The whole suite", "The board, drafts, follow-up, report, business health, and the growth tools."],
    ["Month to month", "No contract. Cancel any month."],
  ],
  askHeading: "What we ask",
  ask: [
    ["A case study", "A case study we can publish later."],
    ["A weekly note", "A short weekly note from you on what broke."],
  ],
  askNote: "Your Quo bill is not waived. You pay Quo for the phone.",
  fitHeading: "Who it fits",
  fit: [
    "Owners of 1 to 5 truck tree companies",
    "A business phone on Quo, or ready to move the work number onto Quo",
    "QuoteIQ for estimates",
  ],
  nextHeading: "What happens next",
  next: [
    ["You reply", "Leave your details below, or use the booking link on the home page."],
    ["A 20 minute look", "We show you Kerf on North Fork Arbor Care, a made-up company. No real customer data is on screen."],
    ["You decide", "If it fits, we talk through setup. If it does not, you have lost 20 minutes."],
  ],
  form: {
    heading: "Tell us about your shop",
    note: "This form is a draft. It is not connected to anything yet, and nothing you type here is saved or sent.",
    notConnected: "Draft only. This form is not connected yet, so nothing was sent.",
    trucks: ["1 truck", "2 to 3 trucks", "4 to 5 trucks", "More than 5"],
    quo: ["Yes, on Quo now", "Not yet, but willing to move", "No"],
    submit: "Send",
  },
};

export const CONTACT_EMAIL = "hello@withkerf.com";

const DRAFT = "DRAFT for review. Not legal advice. Not in effect. This page is not a policy or an agreement yet.";
export const LEGAL = {
  privacy: {
    file: "privacy",
    title: "Privacy",
    eyebrow: "Draft, not in effect",
    draft: DRAFT,
    sections: [
      ["What this site asks you for", ["If you fill in a form on this site, you may type your name, company, phone number, email address, number of trucks, whether you use Quo, and the business system you use. You do not have to fill in a form. You can email " + CONTACT_EMAIL + " instead."]],
      ["What we use it for", ["We use what you send to reply to you about a look at Kerf. We do not sell it."]],
      ["Who reads it", ["Mail sent to " + CONTACT_EMAIL + " is forwarded to the person who runs Kerf."]],
      ["Open items for legal review", ["How long we keep what you send. Who else may see it. How to ask for it to be deleted. Cookies and analytics, if any are added. These are not decided and are not stated here."]],
      ["Questions", ["Write to " + CONTACT_EMAIL + "."]],
    ],
  },
  terms: {
    file: "terms",
    title: "Terms",
    eyebrow: "Draft, not in effect",
    draft: DRAFT,
    sections: [
      ["About this site", ["This site describes Kerf for owners of tree care companies. Nothing on it is an offer, a price, or a guarantee of a result."]],
      ["Pricing", ["Pricing is being finalized. No price on this site binds anyone."]],
      ["The made-up company", ["Any look at Kerf on this site or on a call uses North Fork Arbor Care, a made-up company. It is not a real customer."]],
      ["Open items for legal review", ["Terms of use for the product. Billing and cancellation terms. Liability and warranty language. Governing law. These are not decided and are not stated here."]],
      ["Questions", ["Write to " + CONTACT_EMAIL + "."]],
    ],
  },
};

export const FAQ_PAGE = {
  file: "faq",
  title: "FAQ for tree care company owners | Kerf",
  description: "Twelve plain answers for an owner already on QuoteIQ and Quo. What Kerf reads, what you tap before a text goes, and what this beta does not do. No prices on this page.",
  eyebrow: "FAQ",
  heading: "Questions tree care owners ask about Kerf",
  sub: "These answers are for the owner of a tree company with 1 to 5 trucks, already estimating in QuoteIQ, already on Quo. They are not for a homeowner looking for a crew.",
  tagline: "Your business follows through with Kerf.",
  items: [
  [
    "What does Kerf do?",
    [
      "Leads and estimates from QuoteIQ, and calls and texts from Quo, sit on one board. Each open deal has a score and a next action, so you know who to call first. A reply is drafted in your voice. You send it, edit it, or skip it."
    ]
  ],
  [
    "Who is this beta for?",
    [
      "One owner. About 1 to 5 trucks. You already estimate in QuoteIQ, and you already use Quo. If that is not you, this beta does not have a booking link for you."
    ]
  ],
  [
    "Does Kerf replace QuoteIQ?",
    [
      "No. QuoteIQ stays the record for the customer and the estimate. Kerf reads that record. Moving a card does not write the estimate back, and it does not send a message."
    ]
  ],
  [
    "Does Kerf do the books?",
    [
      "No. Kerf does not become the invoice or the books. It does not read a spreadsheet."
    ]
  ],
  [
    "Does Kerf answer the phone?",
    [
      "No. Quo is the phone. Kerf does not pick up the call. After a missed call, Kerf can leave a text draft. You tap before it goes."
    ]
  ],
  [
    "Can a text go out before I tap?",
    [
      "At the start, nothing goes out until you tap. Undo holds a send for 5 seconds. A message type can send itself later only after 50 sends of that type with no edit, and only after you turn that type on in Rules. You can turn it back. Settings can stop all texts and emails to customers. A drafted text has no price and no discount."
    ]
  ],
  [
    "Does Kerf book the job?",
    [
      "No. Estimate follow-up is a draft. Kerf does not book the visit. A review ask is a draft, with no link in it. A referral can be tracked. The reward is queued for a tap. That tap does not pay anyone."
    ]
  ],
  [
    "What is in the report?",
    [
      "The report is on the screen and shows where the work came from. Kerf does not email that report."
    ]
  ],
  [
    "Is there an app?",
    [
      "Open Kerf in the phone browser and add it to the home screen. There is no App Store app and no Play Store app."
    ]
  ],
  [
    "What is not included at the start?",
    [
      "Kerf does not answer the phone. It does not replace QuoteIQ. Neighbors, Social, Scouts, Ads, and Growth are not in the founding month. Each is a separate yes after the first report on the screen, and only where that part can run. Not on day one. This page does not name a date."
    ]
  ],
  [
    "Where is the price?",
    [
      "Not on this page. The accepted beta price is on the pricing explainer, and each price line there is marked DRAFT. It is not on the live site. The term on that page is month to month during the beta. There is no refund guarantee. The Quo plan price is TBD. This page does not name a dollar."
    ]
  ],
  [
    "What do I see if I look?",
    [
      "The look is North Fork Arbor Care, a made-up company. Nothing is sent while you look. Send is off on that look. No card on that look. No go-live date. The booking link is TBD. Saw and Order is a separate story page. It is not this demo."
    ]
  ]
],
};

// Saw and Order case study, DRAFT (KERA-576). Local draft only: not linked from the site, not published.
// Every fact below traces to a repo doc named in the PR. Anything unsourced is the string "TBC" and
// renders as a marked gap. Do not fill a TBC without Connor's data or written confirmation.
// Case-study template. Add a story by filling this shape: sections of paragraphs, an optional
// "notSaid" list of what the page refuses to claim, and the invite form. Copy follows KERA-877
// (docs/seo/launch-pages/saw-and-order.md): approved facts only, no count, time or dollar.
export const CASE = {
  file: "case",
  title: "Saw and Order, the first shop on Kerf",
  description: "Connor Grovenor runs Saw and Order Tree Care in Highlands Ranch. Kerf holds the board while he is in the tree. This page states no job count and no dollar.",
  draftNote: "Draft. Not published. Nothing here is final until Connor approves it.",
  eyebrow: "Case study",
  headline: ["Saw and Order is", "the first shop on Kerf."],
  tagline: "Your business follows through with Kerf.",
  sub: "This page is about one real company. It is not a promise about yours.",
  sections: [
    { id: "shop", hue: "#B5CB6A", eyebrow: "The shop", heading: "A working tree company.", body: [
      "Connor Grovenor owns Saw and Order Tree Care in Highlands Ranch, Colorado. He is an ISA Certified Arborist. The company started in 2025. He had already been climbing for more than five years.",
    ] },
    { id: "board", hue: "#C98BDC", eyebrow: "Why the board exists", heading: "The work is up in the tree.", body: [
      "A call or a text can still come in. Kerf is the board for that gap. Leads and estimates from QuoteIQ, and calls and texts from Quo, sit in one place. Each open deal has a score and a next action. A reply is drafted in his voice. He sends it, edits it, or skips it. At the start, nothing goes out until he taps.",
      "Kerf does not answer the phone. Quo is the phone. After a missed call, Kerf can leave a text draft. He taps before it goes.",
      "QuoteIQ stays the record for the customer and the estimate. Moving a card does not write the estimate back, and it does not send a message.",
    ] },
    { id: "demo", hue: "#9FB4CF", eyebrow: "The demo", heading: "The demo is a different company.", body: [
      "The look other owners see is not Saw and Order. That look is North Fork Arbor Care, a made-up company. Nothing is sent while you look. Send is off on that look. No real Saw and Order customer is in it.",
    ] },
  ],
  notSaid: {
    eyebrow: "What this page will not say",
    heading: "No numbers we cannot source.",
    body: "This page does not name a customer, show a job photo, or quote a review. It does not say how many jobs came in, how fast a reply went out, or what a job paid. Those figures were not supplied. An owner quote goes here only when Connor writes it or approves it in writing.",
  },
  invite: {
    eyebrow: "Want the same kind of board",
    heading: "Ask for an invite.",
    note: "If you run 1 to 5 trucks, already estimate in QuoteIQ, and already use Quo, ask for an invite. This is a draft form. In this preview it posts to a local stub and nothing is sent or saved.",
    success: "Got it. This is the local stub, so nothing was sent.",
    failure: "That did not go through. Please try again in a minute.",
    trucks: ["1 truck", "2 to 3 trucks", "4 to 5 trucks", "More than 5"],
    quo: ["Yes, on Quo now", "Not yet, but willing to move", "No"],
    submit: "Request an invite",
  },
};
