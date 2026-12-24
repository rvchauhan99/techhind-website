/** SEO pillar page content — exact-match buyer-intent landings */

export type PillarFaq = { question: string; answer: string };

export type PillarPage = {
  slug: string;
  path: string;
  /** Shown in Google as "<metaTitle> | techHind". Keep it under 50 characters. */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  intro: string;
  /** Short, direct answer to "what is this?" near the top of the page. */
  definition?: { title: string; paragraphs: string[] };
  problemTitle: string;
  problemBody: string;
  problemPoints: string[];
  workflowTitle: string;
  workflowSteps: { title: string; body: string }[];
  screenshots?: { title: string; items: { src: string; alt: string; caption: string }[] };
  roles?: { title: string; items: { role: string; body: string }[] };
  modulesTitle: string;
  modules: { title: string; body: string; href: string }[];
  comparisonTitle: string;
  comparisonIntro: string;
  /** Column heading for `generic`. */
  comparisonLabel: string;
  comparisonRows: { capability: string; techhind: string; generic: string; sheets?: string }[];
  showPricing?: boolean;
  guides?: { title: string; href: string }[];
  faqs: PillarFaq[];
  ctaTitle: string;
  ctaBody: string;
};

export const solarCrmPillar: PillarPage = {
  slug: "solar-crm",
  path: "/solar-crm",
  metaTitle: "Solar CRM Software for EPC Companies in India",
  metaDescription:
    "Solar CRM software for Indian EPC companies: leads, site surveys, GST quotations, orders, serial stock, net meter, payments and service. From ₹12,999 a month.",
  keywords: [
    "solar CRM",
    "solar CRM software",
    "CRM for solar business",
    "solar CRM India",
    "solar CRM system",
  ],
  eyebrow: "Solar CRM software",
  h1: "Solar CRM Software for EPC Companies in India",
  intro:
    "techHind keeps every solar job on one record, from the first enquiry to the net meter, the last payment and the service call three years later. Your sales, site, warehouse and accounts teams all work from it.",
  definition: {
    title: "What is a solar CRM?",
    paragraphs: [
      "A solar CRM is customer management software made for companies that sell and install solar systems. Like any CRM, it stores leads, calls and quotations. The difference is what it knows about solar: the DISCOM, the sanctioned load, the roof, the panel serial numbers, the net meter and the subsidy.",
      "This matters because a solar sale does not end when the customer says yes. Material has to be bought, delivered and installed. Papers go to the DISCOM. Money comes in parts. If your CRM stops at the deal, all of this goes back to Excel and WhatsApp.",
      "techHind covers both halves. That is why we also call it a solar management system.",
    ],
  },
  problemTitle: "Signs that Excel and WhatsApp are no longer enough",
  problemBody:
    "Most solar companies start with a spreadsheet and a WhatsApp group, and that works for a while. These are the usual signs that you have outgrown them.",
  problemPoints: [
    "Two people call the same lead, or nobody does",
    "Survey photos are lost in a chat with twenty other customers",
    "The installer finds out on site that material is missing",
    "A customer asks about warranty and nobody can find the serial number",
    "A file is stuck at the DISCOM and no one noticed for two weeks",
    "It takes hours to work out who still has to pay",
  ],
  workflowTitle: "How a solar job moves through techHind",
  workflowSteps: [
    {
      title: "Lead and inquiry",
      body: "Leads come in from Facebook and Instagram forms, Excel files, dealers or a phone call. Each one gets an owner, a call history and a next date. A good lead becomes an inquiry with capacity, location and DISCOM.",
    },
    {
      title: "Site visit and survey",
      body: "The engineer records roof type, area, shade, cable route and photos from the phone. The design and sales teams see the same record.",
    },
    {
      title: "Quotation with GST",
      body: "The quotation is made from the inquiry, with make, model, warranty, GST and subsidy shown separately. A manager can approve it before the PDF goes to the customer. If the customer wants another make, you choose the substitute and the price changes on its own.",
    },
    {
      title: "Order, stock and delivery",
      body: "The accepted quotation becomes the order. Stock is reserved, and purchase orders cover what is missing. You plan the delivery route on a map, and a delivery challan records the serial numbers that leave the warehouse.",
    },
    {
      title: "Installation, net meter and subsidy",
      body: "Fabrication and installation are tracked with photos and approval. Then the order moves through net meter application, installation, subsidy claim and payment of the subsidy.",
    },
    {
      title: "Payments and service",
      body: "Every receipt, balance and follow-up stays on the order. Later, a service ticket or warranty claim opens the same record, including the serial numbers on that roof.",
    },
  ],
  screenshots: {
    title: "See the software",
    items: [
      {
        src: "/platform/solar-order-stages.png",
        alt: "Solar CRM order screen with eleven stages from estimate to subsidy disbursed",
        caption: "Each order shows what is done, what is current and what is pending.",
      },
      {
        src: "/platform/solar-lead-follow-up-log.png",
        alt: "Solar CRM lead screen with call form and call history",
        caption: "Every call is saved with an outcome and the next follow-up date.",
      },
      {
        src: "/platform/solar-serial-inventory-report.png",
        alt: "Solar CRM serial number report for panels and inverters",
        caption: "Panels and inverters are tracked by serial number, warehouse and order.",
      },
      {
        src: "/platform/payment-outstanding.png",
        alt: "Solar CRM outstanding payments split into direct, loan and PDC",
        caption: "Accounts sees every balance, with the payment type and the follow-up button.",
      },
    ],
  },
  roles: {
    title: "What each person in your company gets",
    items: [
      { role: "Owner", body: "Orders by stage, installed kW, stock value and total outstanding on one dashboard." },
      { role: "Sales", body: "A daily follow-up list, quick quotations and the status of every customer they sold to." },
      { role: "Site engineer", body: "Assigned visits and installations on the phone, with photos, serial numbers, trips and expense claims." },
      { role: "Store", body: "Goods receipt, stock by warehouse, transfers, delivery routes and challans." },
      { role: "Accounts", body: "Receipts, payment approval, and dues split by direct payment, loan and PDC." },
      { role: "Service", body: "Tickets, warranty claims and the full history of the installed system." },
    ],
  },
  modulesTitle: "Modules in techHind",
  modules: [
    {
      title: "Lead management",
      body: "Lead board, Meta lead forms, Excel import and follow-ups.",
      href: "/features/solar-lead-management",
    },
    {
      title: "Quotations",
      body: "GST quotations with templates, approval and PDF.",
      href: "/features/solar-quotation-software",
    },
    {
      title: "Orders and installation",
      body: "Eleven project stages, documents, photos and delivery challans.",
      href: "/features/solar-order-management",
    },
    {
      title: "Inventory and serial numbers",
      body: "Purchase orders, goods receipt, warehouses and serial tracking.",
      href: "/features/solar-inventory-software",
    },
    {
      title: "Production and kit assembly",
      body: "Bill of materials, work orders and pick lists for your own kits.",
      href: "/features/solar-production-assembly",
    },
    {
      title: "Dealer sales (B2B)",
      body: "Dealer quotes, orders, shipments, invoices and dues.",
      href: "/features/b2b-solar-trading",
    },
    {
      title: "Payments",
      body: "Receipts, approval, outstanding and payment follow-ups.",
      href: "/features/solar-payment-tracking",
    },
    {
      title: "Service and warranty",
      body: "Tickets, warranty claims and spare parts linked to serial numbers.",
      href: "/features/solar-service-warranty",
    },
    {
      title: "Delivery route planning",
      body: "Stops in a good order on the map, with vehicle capacity and arrival times.",
      href: "/features/solar-delivery-route-planning",
    },
    {
      title: "Field team app",
      body: "Surveys, photos, trips, travel allowance and expense claims.",
      href: "/features/solar-field-team-app",
    },
    {
      title: "HR and payroll (add-on)",
      body: "Selfie attendance, leave, salary slips, letters and hiring.",
      href: "/features/solar-hr-payroll",
    },
  ],
  comparisonTitle: "Solar CRM, general CRM or spreadsheet?",
  comparisonIntro:
    "All three can work, depending on your size. A general CRM can be extended with setup work and add-ons, so ask each vendor to show these steps with your own job.",
  comparisonLabel: "General CRM",
  comparisonRows: [
    {
      capability: "Leads and follow-ups",
      techhind: "Included",
      generic: "Included",
      sheets: "By hand",
    },
    {
      capability: "Leads from Meta forms",
      techhind: "Included",
      generic: "Often available",
      sheets: "Download and copy",
    },
    {
      capability: "Site survey with photos",
      techhind: "Included",
      generic: "Form add-on",
      sheets: "WhatsApp photos",
    },
    {
      capability: "GST quotation with subsidy line",
      techhind: "Included",
      generic: "Template or add-on",
      sheets: "Excel or Word file",
    },
    {
      capability: "Net meter and subsidy stages",
      techhind: "Included",
      generic: "You build them",
      sheets: "Extra columns",
    },
    {
      capability: "Panel and inverter serial numbers",
      techhind: "Included",
      generic: "Separate inventory app",
      sheets: "Possible for one warehouse",
    },
    {
      capability: "Kit assembly with BOM",
      techhind: "Included",
      generic: "Separate software",
      sheets: "By hand",
    },
    {
      capability: "Dealer orders and invoices",
      techhind: "Included",
      generic: "Separate app or ERP",
      sheets: "Separate files",
    },
    {
      capability: "Delivery routes, trips and expense claims",
      techhind: "Included",
      generic: "Separate apps",
      sheets: "Calls and paper bills",
    },
    {
      capability: "Outstanding by loan, PDC and direct",
      techhind: "Included",
      generic: "Custom reports",
      sheets: "By hand",
    },
    {
      capability: "Best for",
      techhind: "Companies that sell and install",
      generic: "Companies that only sell",
      sheets: "A few jobs a month",
    },
  ],
  showPricing: true,
  guides: [
    { title: "How to choose a solar CRM: a checklist", href: "/blog/solar-crm-for-epc-companies-checklist" },
    { title: "How to follow up Meta and WhatsApp leads", href: "/blog/solar-lead-management-software" },
    { title: "Solar quotation format with GST", href: "/blog/solar-quotation-software-india" },
    { title: "Project stages from order to net meter", href: "/blog/solar-project-management-software-india" },
  ],
  faqs: [
    {
      question: "What does solar CRM software do that a general CRM does not?",
      answer:
        "It already has the fields and steps of a solar project: DISCOM, sanctioned load, roof survey, panel serial numbers, delivery challans, net meter and subsidy. In a general CRM you add these yourself or buy other apps for them.",
    },
    {
      question: "How much does solar CRM software cost in India?",
      answer:
        "techHind costs ₹12,999 per month plus tax on the yearly plan and ₹14,999 per month plus tax on the monthly plan. Every plan has up to 200 users and covers sales, projects, stock, dealer sales, payments, service and the phone app. HR and payroll is an optional add-on at extra cost.",
    },
    {
      question: "Is it suitable for a small solar business?",
      answer:
        "Yes, if you sell and install regularly and more than one person works on each job. If you complete only a few jobs a month, a good spreadsheet may be enough for now. Our checklist explains how to decide.",
    },
    {
      question: "Can we move our data from Excel or another CRM?",
      answer:
        "Yes. We help you import customers, open orders and stock when you start. Clean lists with one row for each customer make this faster.",
    },
    {
      question: "Does it have a mobile app?",
      answer:
        "Yes, for Android and iPhone. Sales and site teams use it for leads, quotations, surveys, photos, serial numbers, payments, trips and expense claims. It needs an internet connection for most work.",
    },
    {
      question: "Does it replace Tally?",
      answer:
        "No. techHind tracks customer payments, purchases and dealer invoices, but it is not accounting software. Most companies keep Tally or their CA's system for the books.",
    },
    {
      question: "Can I try it before buying?",
      answer:
        "Yes. You can open the live demo now, or start a 14-day free trial. No credit card is needed.",
    },
  ],
  ctaTitle: "Try it with one of your own jobs",
  ctaBody:
    "Bring one finished job to the demo. We will enter it together, from the lead to the last payment, and you can judge for yourself.",
};

export const solarEpcSoftwarePillar: PillarPage = {
  slug: "solar-epc-software",
  path: "/solar-epc-software",
  metaTitle: "Solar EPC Software for Indian Installers",
  metaDescription:
    "Solar EPC software to run projects after the sale: planning, purchase, stock with serial numbers, installation, net meter, dealer sales and payments.",
  keywords: [
    "solar EPC software",
    "solar EPC software India",
    "solar project management software",
    "solar installer software",
  ],
  eyebrow: "Solar EPC software",
  h1: "Solar EPC Software for Indian Installers",
  intro:
    "Selling the project is one part of the work. techHind helps you deliver it: plan the job, buy the material, send it to the right site, install it, finish the net meter file and collect the money.",
  definition: {
    title: "What is solar EPC software?",
    paragraphs: [
      "EPC means engineering, procurement and construction. Solar EPC software manages these three parts for a solar company: the design and survey details, the purchase and stock of material, and the work at the site, along with the documents and payments for each project.",
      "It is different from design software, which draws the layout and estimates generation. You can keep using your design tool and attach its output to the project in techHind.",
    ],
  },
  problemTitle: "Where projects lose time and money",
  problemBody:
    "The roof work itself is often the quickest part. The delays happen between teams, when one person is waiting for something that another person does not know about.",
  problemPoints: [
    "The team is ready, but the structure or inverter is not in stock",
    "Material goes to the wrong site and no one can trace it",
    "Purchase orders are placed without checking what is already reserved",
    "The net meter file waits for one missing document",
    "Finished projects still have a balance that nobody follows up",
    "Dealer orders and project orders use the same stock without a clear split",
  ],
  workflowTitle: "Run the project in four parts",
  workflowSteps: [
    {
      title: "Plan",
      body: "The confirmed order carries the survey, system size, bill of materials and payment terms. Set the dates and assign the fabricator and installer.",
    },
    {
      title: "Buy and stock",
      body: "Raise purchase orders, receive goods with serial numbers, move stock between warehouses and reserve it for each order.",
    },
    {
      title: "Deliver and install",
      body: "Plan which sites go in one vehicle, and send the material with a delivery challan. The site team records photos, checklists and serial numbers, and a manager approves the installation.",
    },
    {
      title: "Close",
      body: "Track the net meter, inspection and subsidy, collect the balance, and keep the record ready for service and warranty.",
    },
  ],
  screenshots: {
    title: "See the software",
    items: [
      {
        src: "/platform/solar-order-stages.png",
        alt: "Solar EPC software showing project stages from estimate to subsidy",
        caption: "One project with all its stages. This sample order is at the net meter stage.",
      },
      {
        src: "/platform/solar-stock-dashboard.png",
        alt: "Solar stock dashboard with available, reserved and damaged quantities",
        caption: "Stock by product type and warehouse, with reserved quantity shown separately.",
      },
      {
        src: "/platform/delivery-route-plan.png",
        alt: "Solar delivery route plan with six sites on a map and arrival times",
        caption: "One vehicle, six sites. The plan shows distance, driving time and arrival at each site.",
      },
      {
        src: "/platform/solar-bill-of-materials.png",
        alt: "Bill of materials list for standard solar system sizes",
        caption: "Standard material lists for the system sizes you install most.",
      },
    ],
  },
  modulesTitle: "The parts of techHind that EPC teams use",
  modules: [
    {
      title: "Orders and installation",
      body: "Project stages, documents, photos, challans and approvals.",
      href: "/features/solar-order-management",
    },
    {
      title: "Inventory and purchase",
      body: "Purchase orders, goods receipt, warehouses and serial numbers.",
      href: "/features/solar-inventory-software",
    },
    {
      title: "Production and kit assembly",
      body: "BOM, work orders and pick lists for kits built in your warehouse.",
      href: "/features/solar-production-assembly",
    },
    {
      title: "Dealer sales (B2B)",
      body: "Dealer orders, shipments and invoices from the same stock.",
      href: "/features/b2b-solar-trading",
    },
    {
      title: "Payments",
      body: "Receipts, approval and outstanding for every project.",
      href: "/features/solar-payment-tracking",
    },
    {
      title: "Delivery route planning",
      body: "Pending deliveries on a map, with vehicle capacity and arrival times.",
      href: "/features/solar-delivery-route-planning",
    },
    {
      title: "Field team app",
      body: "Installation photos, trips, travel allowance and expense claims.",
      href: "/features/solar-field-team-app",
    },
    {
      title: "Solar CRM",
      body: "Leads, site visits and quotations that feed the projects.",
      href: "/solar-crm",
    },
  ],
  comparisonTitle: "Solar EPC software compared with spreadsheets",
  comparisonIntro:
    "Spreadsheets are fine when one person knows every project. They become risky when several people change the same information.",
  comparisonLabel: "Spreadsheets",
  comparisonRows: [
    { capability: "Project status", techhind: "One live record", generic: "Depends on the last update" },
    { capability: "Stock reserved for a project", techhind: "Automatic from the order", generic: "Marked by hand" },
    { capability: "Serial number history", techhind: "From receipt to roof", generic: "Rarely complete" },
    { capability: "Delivery route", techhind: "Planned on a map", generic: "Phone calls with the driver" },
    { capability: "Site photos and documents", techhind: "On the project", generic: "In chats and folders" },
    { capability: "Travel and site expenses", techhind: "Claimed from the phone with bills", generic: "Paper bills at month end" },
    { capability: "Approvals", techhind: "Saved with name and date", generic: "Phone or message" },
    { capability: "Balance to collect", techhind: "Shown with the project stage", generic: "Separate file" },
    { capability: "Dealer and project stock", techhind: "Same system", generic: "Separate files" },
  ],
  showPricing: true,
  guides: [
    { title: "Project stages from order to net meter", href: "/blog/solar-project-management-software-india" },
    { title: "Panel and inverter serial number tracking", href: "/blog/solar-inventory-software-epc" },
    { title: "Solar BOM and kit assembly", href: "/blog/solar-production-assembly-software" },
    { title: "How to collect outstanding payments", href: "/blog/solar-payment-tracking-software" },
  ],
  faqs: [
    {
      question: "Is solar EPC software the same as solar design software?",
      answer:
        "No. Design software draws the panel layout and estimates generation. EPC software runs the project: material, people, documents and payments. Many companies use both.",
    },
    {
      question: "Is techHind suitable for small and mid-size installers?",
      answer:
        "Yes. It is made for Indian installers who run several projects at the same time and have separate people for sales, store, site and accounts. You can start with orders and stock, and add the other parts later.",
    },
    {
      question: "Can it handle both residential and commercial projects?",
      answer:
        "Yes. You choose the scheme and capacity for each inquiry and order. Residential orders can use the net meter and subsidy stages.",
    },
    {
      question: "Does it replace our CRM and our accounting software?",
      answer:
        "It can replace your CRM, because leads and quotations are included. It does not replace accounting software. Most companies keep Tally or their CA's system for the books.",
    },
    {
      question: "What does it cost?",
      answer:
        "Plans start from ₹12,999 per month plus tax on the yearly plan, for up to 200 users. There is a 14-day free trial.",
    },
  ],
  ctaTitle: "See a full project from order to net meter",
  ctaBody:
    "Open the live demo, or book a call and we will show you the parts your team needs first.",
};

export const solarCrmVsZohoPillar: PillarPage = {
  slug: "solar-crm-vs-zoho",
  path: "/solar-crm-vs-zoho",
  metaTitle: "Solar CRM vs Zoho for Indian EPC Companies",
  metaDescription:
    "Compare Solar CRM vs Zoho for Indian EPC companies. See what each one covers, from leads and GST quotations to serial numbers, net meter and service.",
  keywords: [
    "solar CRM vs Zoho",
    "solar CRM vs Zoho India",
    "Zoho for solar EPC",
  ],
  eyebrow: "Comparison · Solar CRM vs Zoho",
  h1: "Solar CRM vs Zoho for Indian EPC Companies",
  intro:
    "Zoho is a strong general CRM, and you can extend it. A solar EPC company also needs site surveys, stock with serial numbers, net meter tracking, dealer orders and after-sales on the same project. This page compares both, so you can decide which one fits your company.",
  problemTitle: "Where Zoho alone creates parallel systems",
  problemBody:
    "Many EPC teams start on Zoho for contacts and deals, then still run WhatsApp + Excel for surveys, stock serials, challans, and outstanding. Parallel systems are the cost.",
  problemPoints: [
    "Solar pipeline stages are custom-configured, not native",
    "GST solar proposal + approval is bolted on",
    "Panel/inverter serial tracking is not a Zoho CRM default",
    "B2B dealer shipments/invoices usually need another product",
    "DISCOM and subsidy documents need custom fields and stages",
  ],
  workflowTitle: "What to evaluate in a side-by-side demo",
  workflowSteps: [
    {
      title: "Lead → inquiry → site visit",
      body: "Include Meta Lead Ads and DISCOM/capacity fields — not just a contact card.",
    },
    {
      title: "GST quotation → order",
      body: "Branded PDF, approvals, and conversion into a real solar order with stock reservation.",
    },
    {
      title: "Install + serials",
      body: "Capture panel/inverter serials and delivery challans on the same project.",
    },
    {
      title: "Payments + service",
      body: "Outstanding tracking and AMC/warranty after commissioning.",
    },
  ],
  modulesTitle: "Where techHind is built for solar",
  modules: [
    {
      title: "Solar CRM overview",
      body: "What a solar CRM includes, with screenshots and prices.",
      href: "/solar-crm",
    },
    {
      title: "Lead management",
      body: "Meta ads + pipeline designed for solar sales.",
      href: "/features/solar-lead-management",
    },
    {
      title: "Inventory & serials",
      body: "PO, warehouse, serialized components.",
      href: "/features/solar-inventory-software",
    },
    {
      title: "B2B trading",
      body: "Dealer quotes, shipments, invoices.",
      href: "/features/b2b-solar-trading",
    },
  ],
  comparisonTitle: "techHind Solar CRM vs Zoho (at a glance)",
  comparisonIntro:
    "Zoho has many products, and features change. Please check the current details with Zoho before you decide.",
  comparisonLabel: "Zoho CRM",
  comparisonRows: [
    {
      capability: "Solar lead → install stages",
      techhind: "Native",
      generic: "Custom configuration",
    },
    {
      capability: "GST solar quotations + PDF",
      techhind: "Built-in",
      generic: "Templates / add-ons",
    },
    {
      capability: "Panel / inverter serials",
      techhind: "Native inventory",
      generic: "Not CRM-native",
    },
    {
      capability: "Dealer B2B trading",
      techhind: "Included module",
      generic: "Separate apps",
    },
    {
      capability: "Field trips, expenses and payroll",
      techhind: "In the same system (payroll is a paid add-on)",
      generic: "Other Zoho apps",
    },
    {
      capability: "India EPC document context",
      techhind: "Designed in",
      generic: "Manual fields",
    },
  ],
  faqs: [
    {
      question: "Can Zoho be customized for solar?",
      answer:
        "Yes. With custom fields, workflows and other Zoho apps you can build many of these steps. You need someone to set it up and keep it running. techHind includes the solar steps from the start.",
    },
    {
      question: "Is techHind only a CRM?",
      answer:
        "No. It also covers projects, stock, dealer sales, payments and service. The CRM is the starting point.",
    },
    {
      question: "How should we compare in a demo?",
      answer:
        "Ask both vendors to walk lead → quote → order → serial install → payment → service ticket on one project record.",
    },
  ],
  ctaTitle: "Compare them with one of your own jobs",
  ctaBody:
    "Book a demo with one of your own jobs, or start a 14-day free trial.",
};

export const pillarPages: PillarPage[] = [
  solarCrmPillar,
  solarEpcSoftwarePillar,
  solarCrmVsZohoPillar,
];

export const pillarBySlug: Record<string, PillarPage> = Object.fromEntries(
  pillarPages.map((p) => [p.slug, p])
);
