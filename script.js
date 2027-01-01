/* Hazel Sellote — portfolio
   Data first (projects, talks, personal work), then the page behaviour.
   Cover-motion keyframes live in style.css; see 'cover motion' below. */

const PROJECTS = [
  {
    id: 'devportal', shot: 'assets/work-devportal.png', name: 'NCompassTV Dev Portal', mode: 'Team', years: 'Live',
    role: 'Senior UI/UX Designer', shotHint: 'NCompassTV Dev Portal landing',
    url: 'https://knowledge-base-ui-roan.vercel.app/', host: 'knowledge-base-ui-roan.vercel.app',
    tags: ['Internal tools', 'Documentation', 'Web app'],
    summary: 'The internal developer platform for N-Compass TV — documentation, coding standards, a project registry and onboarding guides for all seven engineering and design teams, in one place instead of in people\u2019s heads.',
    did: [
      'Gave each of the seven teams — frontend, backend, web, QA, R&D, UI/UX and Pi Player — its own documentation surface, structured the same way: stack, getting started, folder architecture, coding patterns.',
      'Designed the project registry as live cards carrying status, stack, contacts and first steps, so an engineer can find the owner of any app without asking around.',
      'Shaped the onboarding path so a new engineer or designer reaches a running local build in hours rather than days.',
      'Set the landing page around a terminal that types out the real clone-install-serve sequence, so the portal shows what it is before anyone reads a word.'
    ],
    stats: [['7', 'Teams'], ['20+', 'Projects'], ['Angular 21', 'Core stack']]
  },
  {
    id: 'component-pantry', shot: 'assets/work-component-pantry.png', name: 'Component Pantry', mode: 'Team', years: '2023 — Now',
    role: 'Senior UI/UX Designer', shotHint: 'Component Pantry documentation site, open on the Installation page',
    url: 'https://nctv-strapi.onrender.com/overview/overview-installation', host: 'nctv-strapi.onrender.com',
    tags: ['Design systems', 'SaaS'],
    summary: 'The shared component library behind N-Compass TV\u2019s products \u2014 44 components built with the junior designer I mentor, teaching them UI/UX as we went.',
    goalTitle: 'One Library for every component.',
    goal: [
      'N-Compass TV and NTV360 didn\u2019t have a Design System. The goal for Component Pantry was to create a Library where all the design components are stored in one file.',
      'The components also needed to be accessible to the team and to anyone else who needs to see the Design System. Access had to be limited for interns, who might use it as part of their portfolio.',
      'The Design System also needed security, so that other users couldn\u2019t duplicate or copy the file for their personal work.'
    ],
    did: [
      'I created each component in Figma, including all of its variants.',
      'I prototyped each component, so it looks and feels functional when someone uses or tests it.',
      'I designed it to be developer-friendly. I added annotations to each component, so developers can easily see its properties.',
      'For security purposes, I disabled the duplicate and copy features of the file, to prevent it from being used for personal purposes.'
    ],
    stats: [['44', 'Components'], ['v0.7.18', 'Published'], ['Angular 21+', 'Peer requirement']]
  },
  {
    id: 'ntv360', shot: 'assets/work-ntv360.png', name: 'NTV360', mode: 'Team', years: '2023 — Now',
    role: 'Senior UI/UX Designer', shotHint: 'NTV360 admin dashboard in light mode: host, dealer, advertiser and license totals above a monthly growth chart',
    tags: ['SaaS', 'User research', 'Design systems', 'AI integration'],
    summary: 'End-to-end design for a web-based SaaS ecosystem: research, user flows, wireframes, and a component library the team ships from.',
    goalTitle: 'From Dashboard V1 Legacy to Dashboard V2.',
    goal: [
      'The redesign of the NTV360 web application started in 2024. I was the only designer that year, so I built the Design Components first, before creating the design.',
      'The project already existed, and we call it Dashboard V1 Legacy. Once the Design Components were built and published in Figma, I used Figma to create the low-fidelity wireframes.',
      'The biggest problems I found on Dashboard V1 were the inconsistent use of design elements and a poor user experience. The most common issues were features that didn\u2019t work, functions that didn\u2019t respond, and no confirmation when users created, removed, updated or deleted information.',
      'The Project Manager wanted to update the UX of every page and make it user-centric, based on how users react. We also needed a new way for users to approach, use and set up licenses, dealers, advertisers, hosts and users.',
      'As a designer who also has experience creating web applications, I needed to think outside the box without relying on AI, and use my own experience to come up with solutions for Dashboard V1 Legacy.'
    ],
    did: [
      'I redesigned Dashboard V1 Legacy and named it Dashboard V2.',
      'I gathered all the information needed from the team, including their ideas and suggestions, and collaborated with them on the redesign.',
      'I used the approved low-fidelity wireframes as my guide to create the high-fidelity wireframes with the Design Components. I had published the components in Figma and added them to my Library, so they were easy to drag and use.',
      'I built the design page by page, including the internal pages. These updates include explanations and annotations, so developers can see the properties of the design elements I used and implement them easily.'
    ],
    stats: [['50%', 'Faster to prototype'], ['1', 'Shared library'], ['3 yrs', 'Ownership']]
  },
  {
    id: 'ntv360-directory', shot: 'assets/work-ntv360-directory.png', name: 'NTV360 Directory', mode: 'Team', years: '2026',
    role: 'Senior UI/UX Designer', shotHint: 'NTV360 Directory dashboard: headline numbers from each app above a monthly summary of growth, sales, advertising and operations',
    tags: ['Internal tools', 'Dashboard', 'SaaS', 'Design systems'],
    summary: 'One access point to every N-Compass TV application, with a clear view of how each project is doing and control over who can open what.',
    goalTitle: 'Too many apps, too many logins.',
    goal: [
      'The CEO wanted one place to open every web application and project. With so many separate logins, access details were easy to lose track of.',
      'He also wanted to see the latest updates on each project, including growth and downturn, without opening them one by one.',
      'Just as important, he wanted to decide who can open what. As a designer, for example, I only have access to certain apps, such as Dashboard V2, Prospect Analyzer, GBP and Order Monitoring.'
    ],
    did: [
      'I built the app from the CEO\u2019s point of view: what he needs to see first, and what he needs to control.',
      'I made the CEO the admin. He can add users and choose which applications or projects each person can open. Each user then receives their login details by email.',
      'I used Component Pantry, our shared component library, as an AI skill to create the designs, so every screen follows the same components and rules.',
      'I brought all 24 apps into one directory, grouped by category, with a headline number for each app and one click to open it.',
      'The dashboard opens with a plain summary of the month: growth, sales, advertising and operations, each marked as on track or needing a look.',
      'I also designed a \u201cNeeds your attention\u201d panel that lists problems by severity, from offline screens to failed syncs, and links each one to the app where it gets fixed.'
    ],
    stats: [['24', 'Apps in one place'], ['4', 'Business areas tracked'], ['1', 'Access point']]
  },
  {
    id: 'handvaerker', shot: 'assets/work-handvaerker-dk.png', name: 'Håndværker PH', mode: 'Solo', years: '2021 — 2023',
    role: 'UI/UX, Web & Graphics Designer', shotHint: 'Håndværker PH screens',
    tags: ['Web app', 'Mobile', 'Motion'],
    summary: 'A web and mobile suite for a trades marketplace — wireframes through high-fidelity prototypes, paired with the campaign graphics that launched it.',
    did: [
      'Designed matching web and mobile experiences for booking and managing trade jobs.',
      'Took every release from wireframe to interactive prototype solo.',
      'Produced the launch campaign graphics and motion pieces alongside the product work.'
    ],
    stats: [['2', 'Platforms'], ['Solo', 'Design team'], ['2 yrs', 'Engagement']]
  },
  {
    id: 'minbolig', shot: 'assets/work-minbolig.png', name: 'Min Bolig & MB Pro', mode: 'Team', years: 'Live app',
    role: 'UI/UX Designer', shotHint: 'Min Bolig and MB Pro screens',
    url: 'https://mbpro.haandvaerker.dk/', host: 'mbpro.haandvaerker.dk',
    tags: ['Mobile', 'Web app', 'SaaS', 'User flows'],
    summary: "Both sides of Håndværker.dk's renovation platform — the homeowner app for planning a project and putting it out to tender, and the MB Pro workspace where tradespeople answer with offers and run the job.",
    did: [
      'Designed the homeowner dashboard: consumption, climate rating, property value, and the files and messages tied to the address.',
      'Built the project flow end to end — trade picker, scoped brief, budget estimate and contract type.',
      'Designed the tender journey across both sides so every stage says what happens next, from job received through offers in to contract signed.',
      'Designed the MB Pro partner workspace — sign-in, dashboard and job management — and kept its patterns consistent with the consumer marketplace.'
    ],
    stats: [['2', 'Sides of the market'], ['50', 'Screens designed'], ['DK', 'Market']]
  },
  {
    id: 'partnerlogin', shot: 'assets/work-partnerlogin.png', name: 'Håndværker Partner Login', mode: 'Team', years: 'Live app',
    role: 'UI/UX Designer', shotHint: 'iOS partner app screens',
    url: 'https://apps.apple.com/nl/app/h%C3%A5ndv%C3%A6rker-dk-partnerlogin/id1529848721?l=en-GB',
    host: 'App Store · iOS',
    tags: ['Mobile', 'Web app', 'Motion'],
    summary: 'The iOS companion to the partner portal — tradespeople take their leads and job updates with them on site.',
    did: [
      'Designed the mobile partner experience for iOS, from login through lead and job detail.',
      'Sized every touch target and flow for one-handed use on a job site.',
      "Carried the portal's patterns across to mobile so partners switch devices without relearning."
    ],
    stats: [['iOS', 'Platform'], ['On site', 'Use context'], ['DK', 'Market']]
  },
  {
    id: 'doyoga', shot: 'assets/work-doyoga.png', name: 'DoYoga', mode: 'Client', years: 'Live site',
    role: 'UI/UX & Web Designer', shotHint: 'DoYoga studio site',
    url: 'https://doyoga.dk/', host: 'doyoga.dk',
    tags: ['Web app', 'Mobile', 'Motion'],
    summary: 'A Copenhagen yoga studio booking site — class schedule, membership pricing, yoga types and teacher profiles, with iOS and Android apps beside it.',
    did: [
      'Structured the browse-to-book path: yoga type, schedule, pricing, then free trial sign-up.',
      "Gave teachers and member testimonials real presence so the studio's warmth carries online.",
      'Kept the free-trial and membership calls to action visible without crowding the class content.'
    ],
    stats: [['7', 'Yoga types'], ['2013', 'Studio since'], ['iOS + Android', 'Companion apps']]
  },
  {
    id: 'move', shot: 'assets/work-move.png', name: 'Move Mobility', mode: 'Client', years: 'Live site',
    role: 'UI/UX & Web Designer', shotHint: 'Move Mobility storefront',
    url: 'https://movemobility.com.au/', host: 'movemobility.com.au',
    tags: ['E-commerce', 'Web app', 'Design systems'],
    summary: 'A large NDIS and DVA registered mobility-equipment store for the Australian market — deep catalogue navigation across wheelchairs, beds, pressure care and complex rehab.',
    did: [
      'Structured a shop-by-category and shop-by-condition system so clinicians and families can reach the right equipment fast.',
      'Designed catalogue, product and quote-request flows for a very wide product range.',
      'Kept hire, funding-support and clinical-services journeys legible next to the retail path.'
    ],
    stats: [['11', 'Top categories'], ['NDIS', 'Registered supplier'], ['AU', 'Market']]
  },
  {
    id: 'smyls', shot: 'assets/work-smyls.png', name: 'SMYLS', mode: 'Team', years: '2020 — 2021',
    role: 'UI/UX Designer · TeraVault', shotHint: 'SMYLS billing platform',
    url: 'https://www.smyls.ca/', host: 'smyls.ca',
    tags: ['Web app', 'SaaS', 'User flows'],
    summary: 'Billing software for Canadian physicians — it captures the uninsured services, block billing and third-party invoices that usually go unbilled, and is PIPEDA/PHIPA compliant. Designed from proof of concept through to a commercialised release.',
    did: [
      "Designed the interface for both the desktop app and the Blazor client web app as the project's UI/UX designer.",
      'Worked inside an agile team — interim product manager, dev lead, BSA and QA — across eighteen sprints.',
      'Kept a dense clinical workflow legible as scope grew from PoC to MVP to commercial release.'
    ],
    stats: [['9 mo', 'PoC to launch'], ['18', 'Agile sprints'], ['v1.18', 'Shipped version']]
  },
  {
    id: 'langschwander', shot: 'assets/work-langschwander.png', name: 'Lang \u0026 Schwander', mode: 'Client', years: 'Live site',
    role: 'UI/UX \u0026 Web Designer', shotHint: 'Lang \u0026 Schwander site',
    url: 'https://www.langschwander.com/', host: 'langschwander.com',
    tags: ['Web app', 'UI/UX'],
    summary: 'Site for a boutique hotel interior design firm \u2014 custom hospitality furniture and FF\u0026E for clients across the US, Caribbean and LATAM, led by a full-bleed video hero.',
    stats: [['3', 'Service lines'], ['EN / ES', 'Bilingual'], ['US \u00b7 Caribbean \u00b7 LATAM', 'Markets']]
  },
  {
    id: 'ascend', shot: 'assets/work-ascend.png', name: 'Ascend Corporate', mode: 'Client', years: 'Live site',
    role: 'UI/UX & Web Designer', shotHint: 'Ascend Corporate site',
    url: 'https://www.ascend.com.au/', host: 'ascend.com.au',
    tags: ['Web app', 'User flows', 'Design systems'],
    summary: 'A business-brokerage platform for West Australia — buyers search and shortlist businesses for sale while sellers move through appraisal and listing.',
    did: [
      'Designed the two-sided journey: buyer search and shortlist, seller appraisal and listing.',
      'Made the state-and-category listing search the front door, with a three-step search → review → buy narrative.',
      'Kept trust signals — testimonials, broker credentials, NDA step — inside the enquiry path.'
    ],
    stats: [['13', 'Business categories'], ['2-sided', 'Marketplace'], ['Perth', 'Market']]
  },
  {
    id: 'vertical', shot: 'assets/work-vertical.png', name: 'Vertical Difficult Access', mode: 'Client', years: 'Live site',
    role: 'UI/UX & Web Designer', shotHint: 'Vertical DAS site',
    url: 'https://verticaldifficultaccess.com/', host: 'verticaldifficultaccess.com',
    tags: ['Web app', 'E-commerce', 'Motion'],
    summary: 'Site for a Cebu-based rope-access company — high-rise cleaning, sealant, wind-turbine blade repair and rescue training, alongside a Petzl equipment shop.',
    did: [
      'Built a service-led structure that leads with the work — high-rise cleaning, inspection, tree care, disinfection.',
      'Paired the services with a product catalogue for their Petzl safety gear.',
      'Gave news, competitions and team activity a place so credentials read as proof, not filler.'
    ],
    stats: [['6', 'Service lines'], ['Cebu', 'Based in'], ['20k sq.m', 'MCIA glass']]
  },
  {
    id: 'specialtyrestaurants', name: 'Specialty Restaurants', mode: 'Client', years: 'Live site',
    role: 'UI/UX \u0026 Web Designer', shotHint: 'Specialty Restaurants site',
    url: 'https://www.specialtyrestaurants.com/', host: 'specialtyrestaurants.com',
    tags: ['Web app', 'UI/UX'],
    summary: 'Site for a family-owned US hospitality group founded in 1958 \u2014 17 award-winning restaurants and event venues, each sold on its waterfront, skyline or airport view.',
    stats: [['17', 'Restaurants'], ['1958', 'Founded'], ['65+ yrs', 'Events experience']]
  }
  // Hawaiian Planner — hidden for now. To restore: uncomment this entry,
  // add a comma after the DoYoga entry above, and set the two case-file
  // counts back to 11 (NAV 'work' count below, and the hero stat in index.html).
//   {
//     id: 'hawaiian', shot: 'assets/work-hawaiian.png', name: 'Hawaiian Planner', mode: 'Team', years: 'Live app',
//     role: 'UI/UX Designer', shotHint: 'Hawaiian Planner trip builder',
//     url: 'https://hawaiianplanner.com/', host: 'hawaiianplanner.com',
//     tags: ['Web app', 'SaaS', 'User flows'],
//     summary: 'A trip-planning web app for Hawaii — travellers build an itinerary from activities, hotels, flights, cars and restaurants across the islands, then track the whole trip in one place.',
//     did: [
//       'Designed the guided interview that turns island, dates and party size into a working plan.',
//       'Unified five discovery surfaces — activities, hotels, flights, cars, restaurants — under one browsing pattern.',
//       'Designed accounts, saved trips and the final itinerary view so a plan survives across sessions.'
//     ],
//     stats: [['5', 'Discovery surfaces'], ['4', 'Islands covered'], ['Itinerary', 'Core output']]
//   }
];

/* Talks, conferences and seminars attended — newest first. */
const TALKS = [
  {
    id: 'uxai2026', shot: 'assets/talks/uxai2026.png', name: 'UX+AI Conference 2026',
    kind: 'Attendance', date: 'September 6, 2026', org: 'UX+',
    venue: 'SMX Convention Center, Mall of Asia Complex, Pasay City',
    summary: 'Certificate of attendance \u2014 UX+AI Conference 2026, held 6 September 2026 at the SMX Convention Center, Mall of Asia Complex, Pasay City.'
  },
  {
    id: 'devfest2025', shot: 'assets/talks/devfest2025.png', name: 'DevFest Cebu 2025',
    kind: 'Appreciation', date: 'November 30, 2025', org: 'Google Developer Groups Cebu',
    venue: 'Golden Peak Hotel and Suites, Cebu',
    summary: 'Certificate of appreciation for participation in DevFest Cebu, run by Google Developer Groups Cebu on 30 November 2025 at the Golden Peak Hotel and Suites.'
  },
  {
    id: 'uxresearch101', shot: 'assets/talks/uxresearch101.png', name: 'UX Research 101',
    kind: 'Participation', date: 'March 15, 2025', org: 'CebUXD',
    venue: 'The Company Cebu, Mandaue',
    summary: 'Certificate of participation \u2014 \u201cUX Research 101: A Crash Course In Understanding Users\u201d, a CebUXD session on 15 March 2025 at The Company Cebu Mandaue.'
  },
  {
    id: 'uxplus2024', shot: 'assets/talks/uxplus2024.png', name: 'UX+ Conference 2024',
    kind: 'Attendance', date: 'August 18, 2024', org: 'UX+',
    venue: 'SMX Convention Center, Mall of Asia Complex, Pasay City',
    summary: 'Certificate of attendance \u2014 UX+ Conference 2024, held 18 August 2024 at the SMX Convention Center, Pasay City, covering adaptability, AI in design workflows and career navigation.'
  },
  {
    id: 'graphika2024', shot: 'assets/talks/graphika2024.jpg', name: 'Graphika Manila 2024',
    kind: 'Attendance', date: 'February 17 \u0026 18, 2024', org: 'Graphika Manila',
    venue: 'SMX Convention Center, Mall of Asia Complex, Pasay City',
    summary: 'Certificate of attendance \u2014 Graphika Manila 2024, the conference on creativity, held 17\u201318 February 2024 at the SMX Convention Center, Mall of Asia Complex, Pasay City.'
  }
];

/* PERSONAL and TALKS are kept on purpose. The Personal Works and Events
   sections were removed from the page, but the data and its images are still
   in the repo so either can be restored by re-adding its <section>, its nav
   link, and a renderCards() call in the boot block at the bottom of this file.
   Nothing below renders them today. */

/* Personal projects — concepts and studies from behance.net/hazelnut11. */
const PERSONAL = [
  {
    id: 'haze-ds', shot: 'assets/personal-haze-ds.png', name: 'Haze Design System', mode: 'Solo', years: 'Live',
    role: 'Personal work', shotHint: 'Haze Design System docs',
    url: 'https://haze-design-system.vercel.app/', host: 'haze-design-system.vercel.app', linkLabel: 'View the docs \u2197',
    shots: ['assets/personal/haze-ds/01.png', 'assets/personal/haze-ds/02.png', 'assets/personal/haze-ds/03.png'],
    tags: ['Design systems', 'UI/UX', 'Web design'],
    summary: "My own design system \u2014 and the one this site is built on. Five colour ramps and 22 semantic role tokens that swap for dark mode, every step solved by binary-searching OKLCH lightness to a target WCAG ratio so the contrast is structural rather than lucky."
  },
  {
    id: 'qahoi', shot: 'assets/personal-qahoi.png', name: 'Qahoi Cebu', mode: 'Concept', years: '2020',
    layout: 'grid',
    role: 'Personal work', shotHint: 'Qahoi Cebu concept',
    url: 'https://www.behance.net/gallery/90760669/Mobile-App-for-Qahoi-Cebu', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/qahoi/01.png', 'assets/personal/qahoi/02.png', 'assets/personal/qahoi/03.png', 'assets/personal/qahoi/04.png'],
    tags: ['Branding', 'UI/UX', 'Mobile'],
    summary: "Mobile app and brand concept for Qahoi, a Cebu furniture shop — wordmark, palette and app screens under the line “furnish your space”."
  },
  {
    id: 'marialuisa', shot: 'assets/personal-marialuisa.png', name: 'Maria Luisa Properties', mode: 'Concept', years: '2020',
    role: 'Personal work', shotHint: 'Maria Luisa Properties concept',
    url: 'https://www.behance.net/gallery/90505563/Maria-Luisa-Concept-Design', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/marialuisa/01.png', 'assets/personal/marialuisa/02.gif'],
    tags: ['UI/UX', 'Web design'],
    summary: "Site concept for a Cebu property estate — a full-bleed hero with the wordmark set over the house, leading into the listings."
  },
  {
    id: 'tygie', shot: 'assets/personal-tygie.jpg', name: 'Tygie PH', mode: 'Concept', years: '2020',
    role: 'Personal work', shotHint: 'Tygie PH concept',
    url: 'https://www.behance.net/gallery/90114693/TYGIE-PH-REDESIGN-CONCEPT', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/tygie/01.jpg', 'assets/personal/tygie/02.jpg', 'assets/personal/tygie/03.jpg', 'assets/personal/tygie/04.jpg', 'assets/personal/tygie/05.jpg', 'assets/personal/tygie/06.jpg'],
    tags: ['Branding', 'UI/UX', 'Web design'],
    summary: "Redesign concept for Tygie, a modern Filipiniana wear label — script logotype and a red-led brand direction."
  },
  {
    id: 'hersheys', shot: 'assets/personal-hersheys.jpg', name: 'Hershey’s', mode: 'Concept', years: '2018',
    role: 'Personal work', shotHint: 'Hershey’s concept',
    url: 'https://www.behance.net/gallery/72522633/HERSHEYS-WEB-DESIGN-CONCEPT', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/hersheys/01.jpg'],
    tags: ['UI/UX', 'Web design', 'Illustration'],
    summary: "Web design concept for Hershey’s — a dessert-led landing page built around s’mores photography, with a numbered about section."
  },
  {
    id: 'penshoppe', shot: 'assets/personal-penshoppe.jpg', name: 'Penshoppe', mode: 'Concept', years: '2018',
    role: 'Personal work', shotHint: 'Penshoppe concept',
    url: 'https://www.behance.net/gallery/72522553/PENSHOPPE-WEB-DESIGN-CONCEPT', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/penshoppe/01.jpg'],
    tags: ['UI/UX', 'Web design', 'Illustration'],
    summary: "Web design concept for the Philippine apparel brand — a diamond lookbook carousel over a muted campaign grid, followed by testimonials."
  },
  {
    id: 'bluemagic', shot: 'assets/personal-bluemagic.jpg', name: 'Blue Magic', mode: 'Concept', years: '2018',
    role: 'Personal work', shotHint: 'Blue Magic concept',
    url: 'https://www.behance.net/gallery/72522453/BLUE-MAGIC-WEB-DESIGN-CONCEPT', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/bluemagic/01.jpg'],
    tags: ['UI/UX', 'Web design', 'Illustration'],
    summary: "Web design concept for Blue Magic — a soft, illustrated landing page carried by the teddy-bear campaign art."
  },
  {
    id: 'nickautomatic', shot: 'assets/personal-nickautomatic.jpg', name: 'Nick Automatic', mode: 'Concept', years: '2018',
    role: 'Personal work', shotHint: 'Nick Automatic concept',
    url: 'https://www.behance.net/gallery/72522257/NICK-AUTOMATIC-WEB-DESIGN-CONCEPT', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/nickautomatic/01.jpg'],
    tags: ['UI/UX', 'Web design', 'Graphic design'],
    summary: "Web design concept for the streetwear label — a “handmade world domination” hero set over tattoo-style artwork."
  },
  {
    id: 'adidas', shot: 'assets/personal-adidas.jpg', name: 'Adidas', mode: 'Concept', years: '2018',
    role: 'Personal work', shotHint: 'Adidas concept',
    url: 'https://www.behance.net/gallery/62618941/Adidas-Concept-Design', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/adidas/01.jpg'],
    tags: ['Web design'],
    summary: "Web design concept for Adidas — a type-and-product hero where the shoe cuts through stacked display lettering."
  },
  {
    id: 'businessbuyer', shot: 'assets/personal-businessbuyer.jpg', name: 'BusinessBuyer', mode: 'Concept', years: '2017',
    role: 'Personal work', shotHint: 'BusinessBuyer concept',
    url: 'https://www.behance.net/gallery/49179235/BusinessBuyer', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/businessbuyer/01.jpg'],
    tags: ['Web design', 'UI/UX'],
    summary: "Brand and UI direction for BusinessBuyer — logo, palette and typography set against the product screens."
  },
  {
    id: 'businessbuyerhome', shot: 'assets/personal-businessbuyerhome.jpg', name: 'BusinessBuyer Homepage', mode: 'Concept', years: '2017',
    role: 'Personal work', shotHint: 'BusinessBuyer Homepage concept',
    url: 'https://www.behance.net/gallery/48485375/BusinessBuyer_Homepage-Concept-Design', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/businessbuyerhome/01.jpg'],
    tags: ['Web design'],
    summary: "Homepage concept for BusinessBuyer — a search, review and order narrative over a grid of businesses for sale."
  },
  {
    id: 'portfolio', shot: 'assets/personal-portfolio.jpg', name: 'Home Design Portfolio', mode: 'Concept', years: '2017',
    role: 'Personal work', shotHint: 'Home Design Portfolio concept',
    url: 'https://www.behance.net/gallery/47940853/Portfolio', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/portfolio/01.jpg'],
    tags: ['Web design'],
    summary: "Site design for an interior-design studio — a dark room-photography hero with search, over a gallery of finished spaces."
  },
  {
    id: 'enclave', shot: 'assets/personal-enclave.jpg', name: 'Enclave East Perth', mode: 'Concept', years: '2017',
    role: 'Personal work', shotHint: 'Enclave East Perth concept',
    url: 'https://www.behance.net/gallery/48487935/Enclave-Splash-Page-Design-Concept', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/enclave/01.jpg', 'assets/personal/enclave/02.jpg', 'assets/personal/enclave/03.jpg'],
    tags: ['Web design'],
    summary: "Splash page for an apartment development — mailing-list capture beside a location map and price-list downloads."
  },
  {
    id: 'nyekarma', shot: 'assets/personal-nyekarma.jpeg', name: 'Nye Karma', mode: 'Concept', years: '2016',
    role: 'Personal work', shotHint: 'Nye Karma concept',
    url: 'https://www.behance.net/gallery/44741869/Nye-Karma-Homepage-Design', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/nyekarma/01.jpg'],
    tags: ['Web design'],
    summary: "Homepage design for a hair-care brand — a left-hand nav against an editorial hero and a product row."
  },
  {
    id: 'homepage', shot: 'assets/personal-homepage.jpeg', name: 'Yuken Mari Homepage', mode: 'Concept', years: '2016',
    role: 'Personal work', shotHint: 'Yuken Mari Homepage concept',
    url: 'https://www.behance.net/gallery/44741409/Homepage-Design', host: 'behance.net', linkLabel: 'View on Behance ↗',
    shots: ['assets/personal/homepage/01.jpg'],
    tags: ['Web design'],
    summary: "Homepage concept for a resort brand — a calm sea hero with a booking prompt over a three-up services grid."
  }
];

const WORDS = ['intuitive', 'scalable', 'high-impact'];

/* ---------------------------------------------------------------- helpers */

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
const esc = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

/* ----------------------------------------------------------- cover motion

   Every cover carries a motion layer over the real screenshot. The keyframes
   live in style.css — an SVG <style> inlined into HTML applies to the whole
   document, so per-card styles would collide. Here we only pick the kind and
   hand each card its own phase through --d. */

const MOTION_BY_ID = {
  'devportal': 'term',
  'component-pantry': 'docs',
  'haze-ds': 'scan',
  'ntv360': 'replay',
  'ntv360-directory': 'browse',
  'smyls': 'type',
  'ascend': 'cursor',
  'minbolig': 'tap',
  'partnerlogin': 'tap'
};

function motionKind(p, i) {
  if (MOTION_BY_ID[p.id]) return MOTION_BY_ID[p.id];
  const t = p.tags || [];
  if (t.indexOf('Design systems') > -1) return 'scan';
  if (t.indexOf('Mobile') > -1) return 'tap';
  if (t.indexOf('User flows') > -1) return 'type';
  if (t.indexOf('E-commerce') > -1) return 'cursor';
  if (t.indexOf('Branding') > -1 || t.indexOf('Illustration') > -1) return 'float';
  return i % 2 ? 'float' : 'cursor';
}

const PTR = 'M0 0 56 31 33 38 21 60Z';

/* Shapes are drawn big: a card renders this 2400-unit box at roughly 360px,
   so anything under ~60 units disappears. The pointer glyph is drawn at its
   natural size and scaled up as a group, which keeps the drift distances in
   the outer coordinate system where they belong.

   Judge the cursor's scale by the whole group, not the arrow. The arrow is
   the small part of it; the name chip beside it is most of the width, so a
   scale that looks fine on the arrow alone still lands a wide badge across a
   quarter of the card. Measured on a 478px thumb: at 1.3 the group is ~68px
   across (14% of the card) and the arrow ~14px, about the size of a real
   cursor on a real screen. */

/* NTV360 replays a screen recording of the real dashboard. Everything in here
   is in the recording's own pixels (3360 wide); the outer group in the
   'replay' case maps that onto the card. Clicking a KPI card changes only the
   chart's title block and axis labels, so those are small crops from the video
   packed into one sprite, along with the three chart tooltips. */
const REPLAY_SPRITE = 'assets/ntv360-states.png';
const REPLAY_CARD_X = [40.5, 864.5, 1688.5, 2512.5];

function replayCrop(x, y, w, h, sx, sy) {
  return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" ' +
    'viewBox="' + [sx, sy, w, h].join(' ') + '">' +
    '<image href="' + REPLAY_SPRITE + '" width="800" height="960"/></svg>';
}

// n: 0 hosts (the cover's own chart; its selected outline was edited out so this
// one can move), then 1 dealers, 2 advertisers, 3 licenses
function replayState(n) {
  return '<g class="st st' + n + '">' +
    (n ? replayCrop(70, 725, 790, 105, 0, (n - 1) * 110) +
      replayCrop(130, 835, 50, 610, (n - 1) * 60, 340) : '') +
    '<rect class="sel" x="' + REPLAY_CARD_X[n] + '" y="368" width="782" height="279" rx="20"/></g>';
}

// n: sprite row; x: the month's guide line; box: tooltip left edge; up/down: the two points
function replayTip(n, x, box, up, down) {
  return '<g class="tip tip' + n + '">' +
    '<rect class="band" x="' + (x - 93.5) + '" y="858" width="187" height="572"/>' +
    '<path class="guide" d="M' + x + ' 858V1430"/>' +
    '<circle class="pt up" cx="' + x + '" cy="' + up + '" r="10"/>' +
    '<circle class="pt down" cx="' + x + '" cy="' + down + '" r="10"/>' +
    '<rect class="box" x="' + box + '" y="883" width="338" height="162" rx="14"/>' +
    replayCrop(box + 12, 895, 314, 138, 200, 340 + n * 170) + '</g>';
}

/* The named cursor shared by the covers that replay a recording. Its tip is the
   point that landed. `left` hangs the name chip on the other side, for paths
   that reach the right edge, where the chip would be cut off. */
function recCursor(left) {
  const x = left ? -140 : 40;
  return '<g class="mv"><circle class="rp" cx="0" cy="0" r="80"/><g transform="scale(1.7)">' +
    '<path class="ptr" d="' + PTR + '"/>' +
    '<rect class="chip" x="' + x + '" y="' + (left ? 66 : 56) + '" width="132" height="52" rx="16"/>' +
    '<text class="who" x="' + (x + 66) + '" y="' + (left ? 102 : 92) + '" text-anchor="middle">Hazel</text></g></g>';
}

/* Component Pantry replays a walk through its docs site, in recording pixels.
   One sprite holds every page: the scrolling column, the "On this page" list
   and the sidebar block with that page highlighted. */
function docsCrop(cls, x, y, w, h, sx, sy) {
  return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" ' +
    'viewBox="' + [sx, sy, w, h].join(' ') + '"><g class="' + cls + '">' +
    '<image href="assets/component-pantry-pages.jpg" width="7560" height="2930"/></g></svg>';
}

function motionBody(kind) {
  switch (kind) {
    case 'cursor':
      return '<g transform="translate(380 150)"><g class="mv"><g transform="scale(1.3)">' +
        '<circle class="rp line" cx="0" cy="0" r="46" stroke-width="8" opacity="0"/>' +
        '<path class="halo" d="' + PTR + '" fill="none" stroke-width="17" stroke-linejoin="round"/>' +
        '<path class="ink" d="' + PTR + '"/>' +
        '<rect class="ink" x="40" y="56" width="132" height="56" rx="16"/>' +
        '<text class="on" x="106" y="95" text-anchor="middle">Hazel</text>' +
        '</g></g></g>';

    /* The dev portal's own landing page types a clone-install-serve sequence
       into a terminal, line by line, under a blinking block caret. These
       coordinates sit on the terminal in the cover screenshot: the card's
       2400 x 1180 box and the 2000 x 983 shot share an aspect, so `cover`
       crops almost nothing and the overlay stays registered to it. */
    case 'term':
      return '<g><rect class="step ink" x="1378" y="450" width="840" height="36" rx="9" opacity="0"/></g>' +
        '<rect class="cr ink" x="1422" y="792" width="17" height="34"/>';

    case 'replay':
      return '<g transform="scale(.714286) translate(0 -6)">' +
        [0, 1, 2, 3].map(replayState).join('') +
        replayTip(0, 1589, 1223, 895, 1351) +
        replayTip(1, 1214, 1244, 934, 1277) +
        replayTip(2, 467, 496, 1010, 1277) +
        recCursor(false) + '</g>';

    /* NTV360 Directory, also from a recording and also in recording pixels.
       The page is the full dashboard stitched from the video's scroll, moving
       behind the cover's own sidebar; the panel slides in over both. */
    case 'browse':
      return '<g transform="scale(.714286) translate(0 -6)">' +
        '<g class="page"><image href="assets/ntv360-directory-page.jpg" x="480" y="6" width="2856" height="6092"/></g>' +
        '<rect class="dim" x="0" y="0" width="3360" height="1702"/>' +
        '<g class="panel"><image href="assets/ntv360-directory-panel.jpg" x="2480" y="6" width="880" height="1652"/></g>' +
        recCursor(true) + '</g>';

    case 'docs':
      return '<g transform="scale(.714286) translate(0 -6)">' +
        '<g class="pg pg1">' + docsCrop('', 0, 140, 478, 660, 6240, 1534) +
          docsCrop('scroll', 480, 136, 2310, 1522, 0, 0) +
          docsCrop('', 2796, 136, 552, 1514, 6990, 0) +
          '<g class="toc2">' + docsCrop('', 2810, 398, 430, 300, 5800, 1534) + '</g></g>' +
        '<g class="pg pg2">' + docsCrop('', 0, 140, 478, 660, 6728, 1534) +
          docsCrop('scroll', 480, 136, 2310, 1522, 2330, 0) +
          docsCrop('', 2796, 136, 552, 1100, 4660, 1534) + '</g>' +
        '<g class="pg pg3">' + docsCrop('', 0, 140, 478, 660, 6240, 2204) +
          docsCrop('', 480, 136, 2310, 1514, 4660, 0) +
          docsCrop('', 2796, 136, 552, 1100, 5230, 1534) + '</g>' +
        recCursor(false) + '</g>';

    case 'tap':
      return ['', 'p1', 'p2'].map((ph, n) => {
        const at = [[500, 350], [1320, 760], [1900, 300]][n];
        const c = ph ? ' ' + ph : '';
        return '<g transform="translate(' + at[0] + ' ' + at[1] + ')">' +
          '<circle class="tp' + c + ' halo" cx="0" cy="0" r="196" fill="none" stroke-width="34" opacity="0"/>' +
          '<circle class="tp' + c + ' line" cx="0" cy="0" r="196" stroke-width="22" opacity="0"/>' +
          '<circle class="nub' + c + ' ink" cx="0" cy="0" r="46" opacity="0"/>' +
          '</g>';
      }).join('');

    case 'scan':
      return '<rect class="sweep ink" x="-200" y="0" width="200" height="1180"/>' +
        ['', 'p1', 'p2', 'p3'].map((ph, n) => {
          const at = [[150, 140], [790, 140], [150, 590], [790, 590]][n];
          const c = ph ? ' ' + ph : '';
          return '<rect class="fr' + c + ' line" x="' + at[0] + '" y="' + at[1] + '" ' +
            'width="580" height="370" rx="36" stroke-width="22" opacity=".18"/>';
        }).join('');

    case 'float':
      return ['', 'p1', 'p2'].map((ph, n) => {
        const at = [[220, 270], [1440, 180], [850, 700]][n];
        const c = ph ? ' ' + ph : '';
        return '<g transform="translate(' + at[0] + ' ' + at[1] + ')"><g class="ch' + c + '">' +
          '<rect class="plate" x="0" y="0" width="520" height="168" rx="42"/>' +
          '<rect class="ink" x="46" y="56" width="214" height="26" rx="13" opacity=".5"/>' +
          '<rect class="ink" x="46" y="100" width="128" height="20" rx="10" opacity=".28"/>' +
          '<circle class="ink" cx="430" cy="84" r="30"/>' +
          '</g></g>';
      }).join('');

    case 'type':
      return '<g transform="translate(240 350)">' +
        '<rect class="plate" x="0" y="0" width="1080" height="210" rx="42"/>' +
        '<rect class="ink" x="66" y="92" width="300" height="28" rx="14" opacity=".42"/>' +
        '<rect class="cr ink" x="392" y="68" width="14" height="78"/>' +
        '</g>' +
        '<g transform="translate(240 680)">' +
        '<rect class="line" x="0" y="0" width="1080" height="46" rx="23" stroke-width="12" opacity=".32"/>' +
        '<rect class="fill ink" x="0" y="0" width="1080" height="46" rx="23"/>' +
        '</g>';

    default:
      return '';
  }
}

function motionSvg(kind, i) {
  // A spread of phases so a grid of covers never pulses in unison.
  const d = -((i * 1.7) % 9).toFixed(2);
  return '<svg class="motion m-' + kind + '" viewBox="0 0 2400 1180" aria-hidden="true" ' +
    'focusable="false" style="--d:' + d + 's">' + motionBody(kind) + '</svg>';
}

/* ----------------------------------------------------------------- cards */

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((w) => w.charAt(0)).join('').toUpperCase();
}

function cardHtml(p, i) {
  const kind = motionKind(p, i);
  const cover = p.shot
    ? '<img src="' + esc(p.shot) + '" alt="" loading="lazy" decoding="async" />'
    : '<span>' + esc(initials(p.name)) + '</span>';
  const thumbCls = p.shot ? 'thumb' : 'thumb empty';
  const meta = (p.tags || []).join(' · ');
  return '<a class="gcard reveal" href="/works/' + esc(p.id) + '/" data-id="' + esc(p.id) + '" ' +
      'aria-label="Read the ' + esc(p.name) + ' case study">' +
      '<span class="' + thumbCls + '">' + cover + motionSvg(kind, i) + '</span>' +
      '<span class="card-text">' +
        '<span class="card-head">' +
          '<span class="card-title">' + esc(p.name) + '</span>' +
          '<span class="card-year">' + esc(p.years || '') + '</span>' +
        '</span>' +
        '<span class="card-meta">' + esc(meta) + '</span>' +
      '</span>' +
    '</a>';
}

function renderCards(mountId, list, countId) {
  const mount = document.getElementById(mountId);
  if (!mount) return;
  mount.innerHTML = list.map(cardHtml).join('');
  if (countId) {
    const c = document.getElementById(countId);
    if (c) c.textContent = String(list.length).padStart(2, '0') + ' projects';
  }
  wireShotFallback(mount);
}

/* A screenshot that genuinely fails to load leaves a broken-image box, which
   reads worse than the lettered plate. But a lazy image the reader scrolls
   straight past can be aborted by the browser and fire `error` while the file
   is perfectly fine — so retry once, eagerly, before giving up on it. */
function wireShotFallback(mount) {
  $$('img', mount).forEach((img) => {
    let retried = false;
    img.addEventListener('error', function onErr() {
      if (!retried) {
        retried = true;
        const base = img.getAttribute('src').split('?')[0];
        img.setAttribute('loading', 'eager');
        img.src = base + '?retry=1';
        return;
      }
      img.removeEventListener('error', onErr);
      const thumb = img.parentNode;
      const card = thumb.closest('.gcard, .event');
      const title = card ? $('.card-title', card) : null;
      const name = title ? title.textContent : '';
      thumb.classList.add('empty');
      img.remove();
      thumb.insertAdjacentHTML('afterbegin', '<span>' + esc(initials(name || '—')) + '</span>');
    });
  });
}

/* ----------------------------------------------------------------- theme */

function setTheme(mode, persist) {
  document.documentElement.classList.toggle('dark', mode === 'dark');
  const btn = $('#theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (persist) {
    try { localStorage.setItem('hz-theme', mode); } catch (e) {}
  }
}

/* ----------------------------------------------------------- copy email */

function wireCopyEmail() {
  const status = $('#copy-status');

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  $$('.copy-email').forEach((btn) => {
    let timer;
    btn.addEventListener('click', () => {
      const email = btn.dataset.email;
      const done = (ok) => {
        if (status) {
          status.textContent = ok ? 'Email address copied' : 'Could not copy. Email: ' + email;
        }
        if (!ok) return;
        btn.classList.add('copied');
        clearTimeout(timer);
        timer = setTimeout(() => {
          btn.classList.remove('copied');
          if (status) status.textContent = '';
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => done(true), () => done(fallbackCopy(email)));
      } else {
        done(fallbackCopy(email));
      }
    });
  });
}

/* -------------------------------------------------------- scroll reveal */

function wireReveal() {
  const items = $$('.reveal');
  if (!items.length || !('IntersectionObserver' in window)) {
    items.forEach((n) => n.classList.add('in'));
    return;
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((n) => n.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      // A short stagger across the row the card sits in.
      const peers = $$('.reveal', e.target.parentNode);
      const n = peers.indexOf(e.target);
      e.target.style.transitionDelay = ((n % 3) * 70) + 'ms';
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((n) => io.observe(n));
}

/* ------------------------------------------------ case-page contents list

   Only present on /works/<id>/ pages, where it highlights the section being
   read. On the home page there is no .toc and this returns straight away. */

function wireToc() {
  const links = $$('.toc a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  const map = {};
  links.forEach((a) => { map[a.getAttribute('href').slice(1)] = a; });

  function setActive(id) {
    links.forEach((a) => a.removeAttribute('aria-current'));
    if (map[id]) map[id].setAttribute('aria-current', 'true');
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-20% 0px -65% 0px' });

  const ids = Object.keys(map);
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });

  // The last section is short and never reaches the middle of the screen.
  window.addEventListener('scroll', () => {
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      setActive(ids[ids.length - 1]);
    }
  }, { passive: true });

  links.forEach((a) => {
    a.addEventListener('click', () => setActive(a.getAttribute('href').slice(1)));
  });
}

/* -------------------------------------------------------------- rotator */

function wireRotator() {
  const node = $('#rotator');
  if (!node) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let i = 0;
  node.style.transition = 'opacity .3s ease';
  setInterval(() => {
    node.style.opacity = '0';
    setTimeout(() => {
      i = (i + 1) % WORDS.length;
      node.textContent = WORDS[i];
      node.style.opacity = '1';
    }, 300);
  }, 2600);
}

/* ----------------------------------------------------------------- boot */

document.addEventListener('DOMContentLoaded', () => {
  renderCards('work-cards', PROJECTS, 'workCount');

  // Theme: the inline head script already set the class; sync the label.
  setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light', false);
  const themeBtn = $('#theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark', true);
    });
  }

  wireCopyEmail();
  wireReveal();
  wireToc();
  wireRotator();
});
