/** Distilled from platform-handbook/ for website, SEO, and AEO */

export const platformDifferentiators = [
  "Complete solar lifecycle in one system — sales, operations, and finance",
  "Built for Indian solar EPC — DISCOM, subsidy docs, panel/inverter serial tracking",
  "Role-based workspaces with approval workflows and audit trails",
  "Professional documents — quotation PDFs, challans, B2B invoices, warranty cards",
  "Meta Lead Ads integration — Facebook and Instagram leads sync automatically",
  "B2B dealer quotes, orders, shipments, and invoicing",
  "In-house kit assembly — BOM, work orders, picklists, and production booking",
  "Commission management with approval and payout tracking",
  "Serialized inventory for panels and inverters",
  "Service tickets and warranty claims with traceability",
  "Delivery route planning on a map, with vehicle capacity and arrival times",
  "Phone app for field teams, with trips, travel allowance and expense claims",
  "Attendance, leave, payroll and hiring, as a paid add-on",
  "Dashboards, KPIs, and management reports",
] as const;

/** Rows for "techHind vs. Generic CRMs" on the home page. Keep the right side fair. */
export const platformComparison: readonly { capability: string; techHind?: string; generic: string }[] = [
  { capability: "Project stages from estimate to net meter and subsidy", generic: "You build them yourself" },
  { capability: "DISCOM, sanctioned load and scheme on every customer", generic: "Custom fields" },
  { capability: "Site survey with roof, shade and photos", generic: "Form add-on or separate app" },
  { capability: "GST quotation PDF with manager approval", generic: "Template or add-on" },
  { capability: "Panel and inverter serial numbers", generic: "Separate inventory app" },
  { capability: "Delivery challans and stock kept for each order", generic: "Separate inventory app" },
  { capability: "Kit assembly with BOM and work orders", generic: "Separate production software" },
  { capability: "Dealer quotes, shipments and invoices", generic: "Separate app or ERP" },
  { capability: "Warranty claims linked to serial numbers", generic: "Help-desk app with setup" },
  { capability: "Commission for sales partners", generic: "Custom setup" },
  { capability: "Delivery route plan with vehicle capacity", generic: "Separate app" },
  { capability: "Field trips, km allowance and expense claims", generic: "Separate app" },
  { capability: "Attendance and payroll", techHind: "Paid add-on", generic: "Separate HR software" },
  { capability: "Leads from Facebook and Instagram forms", generic: "Often available" },
  { capability: "Dashboards and reports", generic: "Available" },
];

export const platformModules = [
  {
    icon: "Megaphone",
    title: "Marketing Leads & Meta",
    description:
      "Leads from Facebook and Instagram forms, Excel and phone calls on one board, with a call log and a next date for each.",
    subFeatures: ["Leads from Meta forms", "Lead board and call log", "Daily follow-up list", "Progress up to the order"],
    slug: "solar-lead-management",
  },
  {
    icon: "Search",
    title: "Inquiry Management",
    description:
      "Good leads become inquiries with capacity, scheme, DISCOM and address, and the site visit is planned from the same screen.",
    subFeatures: ["Inquiry board with kW by stage", "Site visit and survey", "District to pincode from lists", "Documents and follow-ups"],
    slug: "solar-lead-management",
  },
  {
    icon: "FileText",
    title: "Quotations",
    description:
      "GST quotations from the inquiry, with standard project prices, substitute items, manager approval and a PDF with your logo.",
    subFeatures: ["GST and subsidy lines", "Substitute items with price effect", "Manager approval", "Several PDF designs"],
    slug: "solar-quotation-software",
  },
  {
    icon: "ShoppingCart",
    title: "Order Lifecycle",
    description:
      "Eleven stages from the estimate to the subsidy, with documents, planning and stock kept for each order.",
    subFeatures: ["Eleven project stages", "Customer documents", "Stock reserved for the order", "Convert an inquiry on the phone"],
    slug: "solar-order-management",
  },
  {
    icon: "Wrench",
    title: "Fabrication & Installation",
    description:
      "The site team updates fabrication and installation with photos, checklists and serial numbers, and a manager approves.",
    subFeatures: ["Photos with name, time and place", "Serial number capture", "Installation approval", "Delivery challans"],
    slug: "solar-order-management",
  },
  {
    icon: "Wallet",
    title: "Payments & Outstanding",
    description:
      "Every receipt and balance on the order, split into direct payment, loan and PDC, with follow-ups and approval.",
    subFeatures: ["Receive payment on the phone", "Payment approval", "Follow-ups and promises", "WhatsApp reminders"],
    slug: "solar-payment-tracking",
  },
  {
    icon: "Package",
    title: "Procurement & Inventory",
    description:
      "Purchase orders, goods receipt, stock by warehouse and the serial number of each panel and inverter.",
    subFeatures: ["Purchase orders", "Goods receipt with serial numbers", "Available and reserved stock", "Transfers between warehouses"],
    slug: "solar-inventory-software",
  },
  {
    icon: "Factory",
    title: "Production / Assembly",
    description:
      "Assemble finished goods from warehouse components with saved BOM versions, work orders, pick lists and one-step stock booking.",
    subFeatures: ["BOM with versions", "Work orders and pick lists", "Kit booking in one step", "Serial numbers inside each kit"],
    slug: "solar-production-assembly",
  },
  {
    icon: "Building2",
    title: "B2B Trading",
    description:
      "Dealer leads, quotes, orders, part shipments, invoices and dues, from the same stock as your projects.",
    subFeatures: ["Dealer leads and quotes", "Part shipments and returns", "GST invoices", "Dealer outstanding"],
    slug: "b2b-solar-trading",
  },
  {
    icon: "Route",
    title: "Delivery Route Planning",
    description:
      "Put the pending deliveries of a warehouse in a good order on the map, with vehicle capacity, driving time and arrival times.",
    subFeatures: ["List and map of deliveries", "Eight planning methods", "Vehicles and drivers", "Open in Google Maps"],
    slug: "solar-delivery-route-planning",
  },
  {
    icon: "Smartphone",
    title: "Field Team App & Expenses",
    description:
      "Surveys, photos, trips and expense claims from the phone, with odometer check, allowance per km and a live team map.",
    subFeatures: ["Trips with odometer photo", "Allowance per km", "Expense claims with bills", "Live map and timesheet"],
    slug: "solar-field-team-app",
  },
  {
    icon: "Users",
    title: "HR & Payroll",
    description:
      "Selfie attendance, leave, monthly payroll, salary slips, HR letters and hiring. A paid add-on.",
    subFeatures: ["Attendance and leave", "Payroll and salary slips", "HR letters", "Hiring board"],
    slug: "solar-hr-payroll",
  },
  {
    icon: "Percent",
    title: "Commission Management",
    description:
      "Configure commission rates, track accruals per order, manager review, and settlement payouts for partners.",
    subFeatures: ["Commission rate setup", "Accrual tracking", "Approval workflow", "Payout settlement"],
    slug: "solar-order-management",
  },
  {
    icon: "Headphones",
    title: "Service & Warranty",
    description:
      "Tickets, paid and AMC visits, spare parts, service invoices and warranty claims on the installed system.",
    subFeatures: ["Tickets and engineer workload", "Visit notes and spare parts", "Service invoice and receipt", "Warranty by serial number"],
    slug: "solar-service-warranty",
  },
  {
    icon: "BarChart3",
    title: "Reports & Audit",
    description:
      "Operations dashboard and reports for payments, deliveries, dealer orders, stock and field trips, with Excel export.",
    subFeatures: ["Operations dashboard", "Payment and delivery reports", "Dealer sales analysis", "Approval history"],
    slug: null,
  },
  {
    icon: "FileOutput",
    title: "Document Outputs",
    description:
      "Generate branded quotation PDFs, order documents, delivery challans, B2B invoices, receipts, and warranty cards.",
    subFeatures: ["Quotation PDFs", "Delivery challans", "B2B invoices", "Warranty cards"],
    slug: "solar-quotation-software",
  },
] as const;

export const platformWorkflow = {
  title: "How techHind Powers Your Entire Solar Business",
  subtitle:
    "The complete B2C journey — from marketing lead to installed project, payment collection, and after-sales service",
  steps: [
    {
      number: "01",
      icon: "📋",
      title: "Lead Capture",
      module: "Marketing Leads & Meta",
      description:
        "Leads arrive via Meta campaigns, CSV import, or manual entry with source and campaign attribution.",
      color: "from-[#00823b] to-[#1b365d]",
    },
    {
      number: "02",
      icon: "🔍",
      title: "Inquiry Qualification",
      module: "Inquiry Management",
      description:
        "Convert qualified leads to inquiries with customer details, capacity, location, and DISCOM information.",
      color: "from-[#00823b] to-[#1b365d]",
    },
    {
      number: "03",
      icon: "📍",
      title: "Site Assessment",
      module: "Follow-up & Site Visit",
      description:
        "Schedule follow-ups, conduct on-site surveys, attach documents, and qualify the opportunity technically.",
      color: "from-[#00823b] to-[#1b365d]",
    },
    {
      number: "04",
      icon: "📄",
      title: "Commercial Proposal",
      module: "Quotations",
      description:
        "Create GST-ready quotations from inquiries, apply pricing, get manager approval, and share PDF with customer.",
      color: "from-[#00823b] to-[#1b365d]",
    },
    {
      number: "05",
      icon: "✅",
      title: "Order Confirmation",
      module: "Order Lifecycle",
      description:
        "Convert approved quotation to order, collect documents, confirm with stock reservation and payment schedule.",
      color: "from-[#00823b] to-[#1b365d]",
    },
    {
      number: "06",
      icon: "⚙️",
      title: "Field Execution",
      module: "Delivery, Fabrication & Installation",
      description:
        "Plan the delivery route, send the material with a challan, install with photos and serial numbers, and get the manager's approval.",
      color: "from-[#00823b] to-[#1b365d]",
    },
    {
      number: "07",
      icon: "💰",
      title: "Financial Closure",
      module: "Payments & Commission",
      description:
        "Record payments, clear outstanding balances, and process commission accrual and settlement.",
      color: "from-[#00823b] to-[#1b365d]",
    },
    {
      number: "08",
      icon: "🛠️",
      title: "After-Sales Service",
      module: "Service & Warranty",
      description:
        "Handle service tickets and warranty claims with full traceability to installed serial numbers.",
      color: "from-[#00823b] to-[#1b365d]",
    },
  ],
} as const;

export const platformFaqs = [
  {
    question: "Does techHind support Meta (Facebook/Instagram) Lead Ads?",
    answer:
      "Yes. techHind Solar CRM integrates with Meta Lead Ads so campaign leads from Facebook and Instagram flow directly into your marketing lead pipeline with source tracking, assignment, and follow-up — no manual CSV downloads required.",
  },
  {
    question: "Can I track solar panel and inverter serial numbers?",
    answer:
      "Yes. techHind supports serialized inventory tracking. Serial numbers are registered at goods receipt and linked to orders, installations, and warranty claims for full component traceability.",
  },
  {
    question: "Does techHind handle B2B dealer orders and invoicing?",
    answer:
      "Yes. The B2B Trading module covers dealer quotes, sales orders, shipments, invoices, and payment outstanding — alongside your residential and commercial EPC project workflow in the same platform.",
  },
  {
    question: "What documents can techHind generate?",
    answer:
      "techHind generates branded quotation PDFs, order documents, delivery challans, B2B invoices, payment receipts, and warranty cards — ready to share with customers and partners.",
  },
  {
    question: "Does techHind manage commission for sales partners?",
    answer:
      "Yes. Commission Management lets you configure rates, track accruals per order, route through manager approval, and settle payouts — integrated with the order and payment lifecycle.",
  },
  {
    question: "Can techHind plan delivery routes?",
    answer:
      "Yes. You see all pending deliveries of a warehouse on a list and a map, choose the vehicle and a planning method, and get the stops in order with distance and arrival times. You can change the order by hand and open the route in Google Maps.",
  },
  {
    question: "Can I check the kilometres and expenses of field staff?",
    answer:
      "Yes. A trip has a photo of the odometer at the start and at the end, and techHind compares it with the recorded route. The travel allowance uses your rate per km. Food, stay and other bills go into an expense claim that the manager and accounts approve.",
  },
  {
    question: "Does techHind have attendance and payroll?",
    answer:
      "Yes, as an optional add-on at extra cost. It covers selfie attendance on the phone, leave approval, monthly payroll, salary slips, HR letters and hiring. We agree the price with you on a call.",
  },
  {
    question: "Can techHind handle in-house kit assembly and production?",
    answer:
      "Yes. You save a bill of materials, create a work order and print a pick list that shows what is short. When the kit is ready, one booking takes the parts out of stock and adds the finished kit, with scrap, rejected parts and substitutes. You can also see which serial numbers went into each kit.",
  },
] as const;

export const platformShowcase = [
  {
    src: "/platform/dashboard-home.png",
    alt: "Operations dashboard with active orders, kW and pending net meter and subsidy work in techHind",
    title: "Operations Dashboard",
    description:
      "Active orders, value and kW, and the work that waits: payments, installations, net meter and subsidy.",
  },
  {
    src: "/platform/marketing-leads-kanban.png",
    alt: "Solar lead board with New, Viewed, Follow Up and Converted columns in techHind",
    title: "Lead Board",
    description:
      "Every lead with its source, owner and next follow-up date.",
  },
  {
    src: "/platform/solar-order-stages.png",
    alt: "Solar order with eleven stages, open at the net meter stage in techHind",
    title: "Project Stages",
    description:
      "One order from the estimate to the subsidy. This one waits for the net meter application.",
  },
  {
    src: "/platform/delivery-route-plan.png",
    alt: "Delivery plan with six solar sites on a map and arrival times in techHind",
    title: "Delivery Route Plan",
    description:
      "Six sites in one trip, with distance, driving time and arrival time.",
  },
  {
    src: "/platform/stocks.png",
    alt: "Solar stock dashboard with value, reserved quantity and stock by warehouse in techHind",
    title: "Stock Dashboard",
    description:
      "Available, reserved and low stock by product type and warehouse.",
  },
  {
    src: "/platform/payment-outstanding.png",
    alt: "Outstanding payments split into direct, loan and PDC in techHind",
    title: "Outstanding Payments",
    description:
      "What each customer still has to pay, with follow-up and receipt buttons.",
  },
  {
    src: "/platform/live-location-map.png",
    alt: "Live map of field staff on duty in Gujarat in techHind",
    title: "Field Team Map",
    description:
      "Who is on duty and where, with the last update time.",
  },
  {
    src: "/platform/reports-b2b-so-lines.png",
    alt: "Dealer sales report with ordered, shipped and pending quantity in techHind",
    title: "Dealer Sales Report",
    description:
      "Order value, shipped quantity and what is still pending for dealers.",
  },
  {
    src: "/platform/service-dashboard.png",
    alt: "Solar service dashboard with overdue tickets and engineer workload in techHind",
    title: "Service Dashboard",
    description:
      "Overdue tickets, AMC and paid calls, and the workload of each engineer.",
  },
] as const;

export const phoneAppScreens = [
  {
    src: "/platform/app-leads.png",
    alt: "Lead call list with overdue follow-ups in the techHind phone app",
    caption: "Sales: today's calls and overdue leads",
  },
  {
    src: "/platform/app-quotations.png",
    alt: "Quotation list with approval status in the techHind phone app",
    caption: "Quotations with amount and approval",
  },
  {
    src: "/platform/app-installation.png",
    alt: "Installation list with customer and system size in the techHind phone app",
    caption: "Installers: assigned sites",
  },
  {
    src: "/platform/app-payment-outstanding.png",
    alt: "Outstanding payments with receive and follow-up buttons in the techHind phone app",
    caption: "Receive a payment on site",
  },
  {
    src: "/platform/app-start-trip.png",
    alt: "Start trip form with vehicle and odometer photo in the techHind phone app",
    caption: "Start a trip with the odometer",
  },
] as const;

export const handbookPdfUrl = "/TechHind-Solar-CRM-Handbook.pdf";
