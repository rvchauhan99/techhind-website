export type PlatformFeature = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  headline: string;
  summary: string;
  businessPurpose: string;
  capabilities: string[];
  howItWorks: string[];
  screenshots: { src: string; alt: string }[];
  /** Screens of the phone app, shown side by side. */
  phoneScreens?: { src: string; alt: string; caption: string }[];
  /** Something the buyer has to know before the demo. */
  note?: string;
  faqs?: { question: string; answer: string }[];
  relatedSlugs: string[];
  /** Blog guide linked from this page. */
  guideSlug?: string;
  /** Free tool linked from this page. */
  tool?: { href: string; title: string };
};

export const platformFeatures: PlatformFeature[] = [
  {
    slug: "solar-lead-management",
    title: "Solar Lead Management & Meta Integration",
    metaTitle: "Solar Lead Management Software with Meta Ads",
    metaDescription: 
      "Solar lead management software for EPC companies: Facebook and Instagram form leads, a lead board, call log, daily follow-up list and progress up to the order.",
    keywords: [
      "solar lead management software India",
      "Meta lead ads solar CRM",
      "solar lead CRM",
      "Facebook leads solar EPC",
    ],
    headline: "Solar Lead Management & Meta Lead Ads",
    summary: 
      "Keep every lead from Facebook, Instagram, Excel files, dealers and phone calls on one board. Each lead has an owner, a call history and a next date, and you can see how far it went after it became an inquiry or an order.",
    businessPurpose: 
      "Call every new lead on time, stop losing the slow ones, and know which campaign brings real orders.",
    capabilities: [
      "Lead board with New, Viewed, Follow Up and Converted columns",
      "Leads from Facebook and Instagram forms, with the campaign name",
      "Call log with channel, outcome, reason and next follow-up date",
      "Follow-up list with Today, Overdue and Tomorrow filters",
      "Excel import, lead assignment and call report",
      "Progress of each converted lead: inquiry status or order stage",
      "A separate board for dealer leads",
      "Address from lists: district, taluka, village and pincode",
    ],
    howItWorks: [
      "A lead arrives from a Meta form, an Excel file or manual entry and gets an owner",
      "The salesperson calls, saves the outcome and sets the next date",
      "A good lead becomes an inquiry with capacity, DISCOM and scheme",
      "The lead keeps showing the progress, so you can compare campaigns by orders and not only by leads",
    ],
    screenshots: [
      {
        src: "/platform/marketing-leads-kanban.png",
        alt: "Solar leads board with New, Viewed, Follow Up and Converted columns in techHind",
      },
      {
        src: "/platform/solar-lead-follow-up-log.png",
        alt: "Solar lead details with a call form and call history in techHind",
      },
      {
        src: "/platform/solar-inquiry-board.png",
        alt: "Solar inquiry board with total kW in each stage in techHind",
      },
    ],
    phoneScreens: [
      {
        src: "/platform/app-leads.png",
        alt: "Lead call list with overdue follow-ups in the techHind phone app",
        caption: "Today, overdue and all leads, with a call button on each one",
      },
    ],
    relatedSlugs: ["solar-quotation-software", "solar-order-management"],
    guideSlug: "solar-lead-management-software",
  },
  {
    slug: "solar-quotation-software",
    title: "Solar Quotation Software",
    metaTitle: "Solar Quotation Software with GST",
    metaDescription: 
      "Solar quotation software for Indian EPC companies: GST and subsidy lines, equipment choices with price effect, manager approval and a PDF with your own logo.",
    keywords: [
      "solar quotation software India",
      "GST solar quotation",
      "solar proposal software",
      "solar EPC quotation PDF",
    ],
    headline: "GST-Ready Solar Quotations",
    summary: 
      "Make a quotation from the inquiry in a few minutes. Customer, scheme and system size are filled in, the project price brings the equipment, and the PDF shows GST and subsidy in separate lines.",
    businessPurpose: 
      "Send correct quotations quickly, keep discounts under control, and stop typing the same customer details again.",
    capabilities: [
      "Quotation from the inquiry, with customer, scheme and capacity filled in",
      "Standard project prices for the system sizes you sell most",
      "Panel, inverter, cable, ACDB and DCDB with make, size, quantity and warranty",
      "Substitute items with a set price effect, for example another panel make",
      "GST, discount and subsidy in separate fields",
      "Manager approval when a price goes below the set price",
      "Several PDF designs, including a 2-page GST breakup, chosen for each branch",
      "Quotations on the phone, with the PDF ready to share",
    ],
    howItWorks: [
      "Open the inquiry and create the quotation",
      "Choose the project size. Equipment, price and GST are filled in and can be changed",
      "Pick a substitute item if the customer wants another make. The price changes on its own",
      "If the price is below the limit, a manager approves it or sends it back",
      "Share the PDF. When the customer agrees, turn the quotation into an order",
    ],
    screenshots: [
      {
        src: "/platform/solar-quotation-equipment.png",
        alt: "Solar quotation form with panel and inverter make, size, quantity and warranty in techHind",
      },
      {
        src: "/platform/solar-quotation-approval.png",
        alt: "Solar quotations waiting for manager approval in techHind",
      },
    ],
    phoneScreens: [
      {
        src: "/platform/app-quotations.png",
        alt: "Quotation list with approval status in the techHind phone app",
        caption: "Quotations with amount, validity and approval status",
      },
    ],
    relatedSlugs: ["solar-lead-management", "solar-order-management"],
    guideSlug: "solar-quotation-software-india",
    tool: { href: "/tools/solar-gst-calculator", title: "Solar GST calculator and Excel quotation format" },
  },
  {
    slug: "solar-order-management",
    title: "Solar Order & Project Management",
    metaTitle: "Solar Project Management Software India",
    metaDescription: 
      "Solar project management software for EPC companies: eleven stages from estimate to subsidy, documents, delivery, installation photos and net meter tracking.",
    keywords: [
      "solar EPC project management",
      "solar order management software",
      "solar installation tracking India",
      "solar project lifecycle software",
    ],
    headline: "Solar Order & Project Lifecycle",
    summary: 
      "Follow every solar project through eleven stages, from the estimate to delivery, installation, net meter and subsidy. Each order shows what is finished, what is current and who has to act.",
    businessPurpose: 
      "Give operations one place to see which projects move, which are stuck and which document is missing.",
    capabilities: [
      "Eleven stages: estimate, payment, planning, delivery, fabrication, installation, net meter and subsidy",
      "Order list with kW and number of orders in each stage",
      "Customer documents collected once and kept on the order",
      "Delivery board with pending, partly delivered and complete orders",
      "Delivery location of each site, from the site visit, a map link or the address",
      "Fabrication and installation with photos, checklists and serial numbers",
      "Installation approval by the managers you choose",
      "Commission for sales partners on each order",
    ],
    howItWorks: [
      "Turn the accepted quotation into an order and collect the documents",
      "Plan the job, reserve the stock and send the material with a delivery challan",
      "Assign the fabricator and installer. They update the work and photos from the phone",
      "A manager approves the installation",
      "Apply for the net meter, follow the subsidy and collect the balance",
    ],
    screenshots: [
      {
        src: "/platform/solar-order-stages.png",
        alt: "Solar order with eleven stages, open at the net meter stage in techHind",
      },
      {
        src: "/platform/confirm-order-pipeline.png",
        alt: "List of confirmed solar orders with capacity by stage in techHind",
      },
      {
        src: "/platform/delivery-execution-board.png",
        alt: "Delivery board with pending, partly delivered and complete orders in techHind",
      },
    ],
    phoneScreens: [
      {
        src: "/platform/app-installation.png",
        alt: "Installation list with customer and system size in the techHind phone app",
        caption: "The installer sees the assigned sites",
      },
      {
        src: "/platform/app-delivery.png",
        alt: "Delivery list by warehouse in the techHind phone app",
        caption: "The store team sees what has to go out",
      },
    ],
    relatedSlugs: ["solar-delivery-route-planning", "solar-inventory-software", "solar-field-team-app"],
    guideSlug: "solar-project-management-software-india",
  },
  {
    slug: "solar-inventory-software",
    title: "Solar Inventory & Procurement",
    metaTitle: "Solar Inventory Management Software India",
    metaDescription: 
      "Solar inventory software for EPC companies: purchase orders, goods receipt, panel and inverter serial numbers, stock by warehouse and reserved material.",
    keywords: [
      "solar inventory management software",
      "solar procurement software India",
      "solar panel inventory tracking",
      "serialized solar inventory",
    ],
    headline: "Procurement & Serialized Inventory",
    summary:
      "Manage solar component supply from purchase orders and goods receipt through real-time stock levels and serial number tracking for panels and inverters.",
    businessPurpose:
      "Ensure the right components are available for every project with accurate stock, serial traceability, and warehouse control.",
    capabilities: [
      "Purchase orders with HSN code, GST, price per watt and supplier terms",
      "Supplier list with credit days and vendor category",
      "Goods receipt against the order, with serial number capture",
      "Stock by warehouse: available, reserved, damaged and value",
      "Serial number report with status, warehouse and the order it went to",
      "Stock reserved for confirmed orders",
      "Transfers and adjustments between warehouses",
      "Rights for each warehouse manager, such as receiving, delivery and dealer shipments",
    ],
    howItWorks: [
      "Raise purchase order to supplier with line items",
      "Receive goods and register serial numbers at inward",
      "Monitor stock levels and reserve inventory for orders",
      "Issue stock against installation and delivery challans",
    ],
    screenshots: [
      {
        src: "/platform/solar-serial-inventory-report.png",
        alt: "Serial number report for solar panels and inverters in techHind",
      },
      {
        src: "/platform/solar-stock-dashboard.png",
        alt: "Solar stock dashboard by product type and warehouse in techHind",
      },
      {
        src: "/platform/solar-purchase-order-form.png",
        alt: "Purchase order for solar panels with price per watt and GST in techHind",
      },
    ],
    relatedSlugs: ["solar-order-management", "b2b-solar-trading", "solar-production-assembly"],
    guideSlug: "solar-inventory-software-epc",
  },
  {
    slug: "solar-production-assembly",
    title: "Solar Production & Kit Assembly",
    metaTitle: "Solar Kit Assembly and BOM Software",
    metaDescription:
      "Assemble solar kits in your own warehouse: bill of materials, work orders, shortage pick lists, one-step stock booking, scrap and serial number tracking.",
    keywords: [
      "solar production software India",
      "solar kit assembly software",
      "solar BOM software India",
      "solar work order software",
      "solar manufacturing software EPC",
    ],
    headline: "Production / Assembly — BOM to Finished Good",
    summary:
      "Assemble inverter kits, junction boxes, and pre-wired units in-house from warehouse components — with versioned BOMs, work orders, picklists, and one-step production booking that keeps stock and costs accurate.",
    businessPurpose:
      "Give warehouse and production teams a manufacturing loop inside the same Solar Management System that runs inventory, B2B, and project dispatch — without spreadsheets or a separate MES.",
    capabilities: [
      "Versioned BOM Master with material and operation standard costs",
      "Work orders with approval that keep the BOM version they started with",
      "Shortage-aware picklist PDFs for warehouse picking",
      "One booking that takes parts out of stock and adds the finished kit",
      "Automatic use of parts, with scrap, rejected and substitute parts",
      "Serial history from the finished kit back to each part inside it",
      "Production dashboard KPIs, pipeline board, and Excel exports",
      "Branded work order and picklist PDF documents",
    ],
    howItWorks: [
      "Define and activate a BOM recipe for the finished-good SKU",
      "Create a work order, review shortages, and approve to freeze the BOM snapshot",
      "Print the picklist, stage components, then post assembly bookings",
      "Finished goods land in stock with cost roll-up — ready for dispatch, B2B, or install",
    ],
    screenshots: [
      {
        src: "/platform/assembly-dashboard.png",
        alt: "Kit assembly dashboard with open work orders, output and cost in techHind",
      },
      {
        src: "/platform/solar-bill-of-materials.png",
        alt: "Bill of materials list for standard solar system sizes in techHind",
      },
    ],
    relatedSlugs: ["solar-inventory-software", "b2b-solar-trading", "solar-order-management"],
    guideSlug: "solar-production-assembly-software",
  },
  {
    slug: "b2b-solar-trading",
    title: "B2B Solar Trading",
    metaTitle: "Solar Dealer and Distributor Software",
    metaDescription: 
      "Software for solar dealers and distributors: dealer leads, quotes, sales orders, part shipments, returns, GST invoices and outstanding, with your own stock.",
    keywords: [
      "B2B solar dealer software",
      "solar distributor software India",
      "B2B solar invoicing",
      "solar trading platform",
    ],
    headline: "B2B Dealer Quotes, Orders & Invoices",
    summary: 
      "Sell panels, inverters and kits to dealers from the same stock that your projects use. Dealer leads, quotes, orders, shipments, invoices and dues stay in one place, separate from your rooftop projects.",
    businessPurpose:
      "Support dealer and distributor relationships with the same system that runs your EPC project operations.",
    capabilities: [
      "Dealer leads on their own board, with follow-ups",
      "Dealer quotes with HSN code, price per watt, discount and GST",
      "Sales orders with part shipments and returns",
      "Sales planning: which dealer needs what, and when",
      "Invoices made from the shipment",
      "Payment outstanding for each dealer",
      "Report of ordered, shipped and pending quantity",
      "The same stock and serial numbers as your projects",
    ],
    howItWorks: [
      "Add the dealer lead and follow it up",
      "Send a quote and turn it into a sales order",
      "Ship all of it or a part, with serial numbers",
      "Make the invoice from the shipment and follow the payment",
    ],
    screenshots: [
      {
        src: "/platform/b2b-sales-orders.png",
        alt: "Solar dealer sales orders with status, warehouse and amount in techHind",
      },
      {
        src: "/platform/solar-dealer-quote-form.png",
        alt: "Dealer quote with price per watt, discount and GST in techHind",
      },
      {
        src: "/platform/reports-b2b-so-lines.png",
        alt: "Dealer sales report with ordered, shipped and pending quantity in techHind",
      },
    ],
    relatedSlugs: ["solar-inventory-software", "solar-payment-tracking"],
    guideSlug: "solar-inventory-software-epc",
  },
  {
    slug: "solar-payment-tracking",
    title: "Solar Payment Collection & Outstanding",
    metaTitle: "Solar Payment Collection Software India",
    metaDescription: 
      "Solar payment collection software: outstanding by direct, loan and PDC, payment approval, receipts, follow-ups and WhatsApp reminders for Indian EPC companies.",
    keywords: [
      "solar payment collection software",
      "solar outstanding tracking",
      "EPC payment management India",
      "solar project payment CRM",
    ],
    headline: "Payments & Outstanding Tracking",
    summary: 
      "See what every customer still has to pay, split into direct payment, loan and post-dated cheque. Log follow-ups, receive payments in the office or on site, and approve each entry before it counts.",
    businessPurpose: 
      "Collect the balance of finished projects on time, without a separate Excel file.",
    capabilities: [
      "Total outstanding, split into direct payment, loan and PDC",
      "Follow-ups with outcome, promised amount and next date",
      "Payment entry with mode, bank account and a photo of the receipt or cheque",
      "Approval of each payment, with the history of who approved it",
      "Payment receipt as a PDF",
      "WhatsApp payment reminders from your own business number",
      "Collection report by month, payment mode, branch and person",
      "Separate outstanding for dealers",
    ],
    howItWorks: [
      "Record the payment against the order, in the office or from the phone",
      "Accounts checks the entry and approves it",
      "Open the outstanding list and call the highest or oldest balances",
      "Save the promise and the next date, so nobody forgets it",
    ],
    screenshots: [
      {
        src: "/platform/solar-outstanding-report.png",
        alt: "Outstanding payments split by direct, loan and PDC in techHind",
      },
      {
        src: "/platform/solar-payment-follow-up.png",
        alt: "Payment follow-up form with outcome and next date in techHind",
      },
    ],
    phoneScreens: [
      {
        src: "/platform/app-payment-outstanding.png",
        alt: "Outstanding payments with receive and follow-up buttons in the techHind phone app",
        caption: "Receive a payment or log a follow-up from the phone",
      },
    ],
    relatedSlugs: ["solar-order-management", "b2b-solar-trading"],
    guideSlug: "solar-payment-tracking-software",
  },
  {
    slug: "solar-service-warranty",
    title: "Solar Service & Warranty Management",
    metaTitle: "Solar AMC & Warranty Management Software India",
    metaDescription: 
      "Solar service and warranty software: complaint tickets, paid and AMC visits, spare parts, service invoices and warranty claims linked to panel serial numbers.",
    keywords: [
      "solar AMC software India",
      "solar warranty management",
      "solar service ticket software",
      "solar O&M management software",
    ],
    headline: "Service Tickets & Warranty Claims",
    summary:
      "Handle after-sales service and warranty with full traceability to installed serial numbers — tickets, claims, spare parts, and service billing in one module.",
    businessPurpose:
      "Support customers post-installation with structured service workflows and warranty accountability.",
    capabilities: [
      "Service tickets linked to the original order",
      "Free, paid and AMC calls, with the visit fee",
      "Engineer assignment and workload",
      "Visit notes: observation, diagnosis and work done",
      "Spare part requests from your stock",
      "Service invoice, payment and receipt on the ticket",
      "Warranty claims with serial numbers",
      "Dashboard with overdue tickets, service income and collection",
    ],
    howItWorks: [
      "Customer raises service request or warranty claim",
      "Assign to service team with linked order and serial data",
      "Track resolution, parts used, and service billing",
      "Maintain warranty history for audit and compliance",
    ],
    screenshots: [
      {
        src: "/platform/service-dashboard.png",
        alt: "Solar service dashboard with overdue tickets and engineer workload in techHind",
      },
      {
        src: "/platform/solar-service-ticket.png",
        alt: "Solar service ticket with visit notes, spare parts, invoice and payment in techHind",
      },
    ],
    relatedSlugs: ["solar-order-management", "solar-inventory-software"],
    guideSlug: "solar-inventory-software-epc",
  },
  {
    slug: "solar-delivery-route-planning",
    title: "Delivery Route Planning",
    metaTitle: "Delivery Route Planning for Solar Material",
    metaDescription:
      "Plan which orders go in which vehicle and in what order. Solar delivery route planning with a map, panel capacity, arrival times and drivers, inside your CRM.",
    keywords: [
      "delivery route planning software",
      "solar material delivery planning",
      "route planning for solar installers",
      "delivery route planner India",
    ],
    headline: "Plan the Delivery Route Before You Load the Vehicle",
    summary:
      "See every order that waits for delivery on a list and a map. Choose the vehicle and the time it leaves, and techHind puts the stops in a good order, with distance, driving time and arrival time for each customer.",
    businessPurpose:
      "Send more sites with each trip, load the vehicle in the right order, and tell the customer when the material will arrive.",
    capabilities: [
      "Pending deliveries of a warehouse on a list and a map",
      "Eight planning methods, such as fastest, shortest, priority first or due date first",
      "Compare all methods for the same orders: km, driving time and finishing time",
      "Vehicle capacity in panels. Orders that do not fit are listed as left out",
      "Leaving time, unloading time at each stop and end of the working day",
      "Move, add or remove stops by hand",
      "Saved plans with a number, vehicle, driver and transporter",
      "Open the finished route in Google Maps",
    ],
    howItWorks: [
      "Choose the warehouse, the delivery date and the vehicle",
      "Select the orders, or select all that are shown",
      "Pick a planning method and check the stops on the map",
      "Change the order of the stops if you know the area better",
      "Save the plan, confirm it and open the route in Google Maps for the driver",
    ],
    screenshots: [
      {
        src: "/platform/delivery-route-plan.png",
        alt: "Delivery plan with six solar sites on a map and arrival time for each stop in techHind",
      },
      {
        src: "/platform/delivery-route-planner.png",
        alt: "Orders waiting for delivery on a list and a map in techHind",
      },
    ],
    faqs: [
      {
        question: "How does techHind know where the site is?",
        answer:
          "It uses the location that the engineer recorded at the site visit. You can also paste a Google Maps link or place the pin on the map. If there is no exact location, the address and pincode give an approximate one, and the screen marks it as approximate.",
      },
      {
        question: "Can I change the route myself?",
        answer:
          "Yes. You can move a stop up or down, take one out or use your own order. The arrival times are worked out again.",
      },
      {
        question: "What happens when the material does not fit in one vehicle?",
        answer:
          "Orders with a higher priority and closer sites stay in the plan. The others are listed as left out, so you can plan a second vehicle.",
      },
      {
        question: "Are the arrival times exact?",
        answer:
          "They are estimates from the road distance, the vehicle speed and the unloading time that you set. Traffic is not included, so give the customer a time window.",
      },
    ],
    relatedSlugs: ["solar-order-management", "solar-inventory-software", "solar-field-team-app"],
    guideSlug: "solar-project-management-software-india",
  },
  {
    slug: "solar-field-team-app",
    title: "Field Team App, Trips & Expenses",
    metaTitle: "Field Staff App for Solar Companies",
    metaDescription:
      "Phone app for solar field teams: site surveys, installation photos, trips with odometer and GPS km, travel allowance, expense claims and a live team map.",
    keywords: [
      "field staff tracking app India",
      "solar field service app",
      "travel allowance app",
      "expense claim app for field staff",
      "solar installer app",
    ],
    headline: "One App for the Field Team, From Survey to Expense Claim",
    summary:
      "Engineers, installers and salespeople do their work from the phone: leads, site surveys, installation photos, payments and trips. The office sees where the team is, how far they travelled and what has to be paid back.",
    businessPurpose:
      "Get photos and updates on the same day, pay the travel allowance from checked kilometres, and stop collecting paper bills at the end of the month.",
    capabilities: [
      "Site surveys, fabrication and installation with photos stamped with name, time and place",
      "Photos upload while the form is being filled, with a retry when the network drops",
      "Trips with vehicle, start and end odometer photo, and a recorded route",
      "Odometer km compared with the estimated road km, to show trips that do not match",
      "Travel allowance per km for bike and car",
      "Expense claims with several expenses and up to five bills for each one",
      "Two approvals: the reporting manager first, then accounts",
      "Spending limits by category, designation, department or branch",
      "Live map, timesheet and daily distance for people on duty",
    ],
    howItWorks: [
      "The engineer starts a trip with the vehicle and a photo of the odometer",
      "At the site, the survey, photos or installation update are saved on the customer's record",
      "At the end of the trip, techHind compares the odometer with the recorded route and works out the allowance",
      "Food, stay, toll and other bills go into an expense claim from the phone",
      "The manager and accounts approve the claim, or send it back with a reason",
    ],
    screenshots: [
      {
        src: "/platform/field-trip-map.png",
        alt: "Field trip with recorded route, odometer km and estimated road km in techHind",
      },
      {
        src: "/platform/live-location-map.png",
        alt: "Live map of field staff on duty in Gujarat in techHind",
      },
      {
        src: "/platform/expense-claims.png",
        alt: "Team expense claims with manager and accounts status in techHind",
      },
    ],
    phoneScreens: [
      {
        src: "/platform/app-home.png",
        alt: "Office menu of the techHind phone app with inquiry, orders, quotation and leads",
        caption: "Each person sees only the parts that their role allows",
      },
      {
        src: "/platform/app-start-trip.png",
        alt: "Start trip form with vehicle, odometer reading and photo in the techHind phone app",
        caption: "Start a trip with the odometer photo",
      },
      {
        src: "/platform/app-installation.png",
        alt: "Installation list with customer and system size in the techHind phone app",
        caption: "Assigned installation sites",
      },
    ],
    note:
      "Location is recorded only for people on duty tracking or on a trip, and the app asks each person for permission first. Tell your team what you record and why.",
    faqs: [
      {
        question: "Does the app track people all day?",
        answer:
          "No. The route is recorded during a trip, and duty tracking runs between punch in and punch out for the people you choose. The phone asks for permission before it shares the location.",
      },
      {
        question: "How is the travel allowance calculated?",
        answer:
          "You set a rate per km for bike and car. When a trip ends, techHind compares the odometer km with the estimated road km and works out the allowance from the distance and the rate. A trip with a large difference is marked, so a manager can check it.",
      },
      {
        question: "Does the app need internet?",
        answer:
          "Yes, for most work. The trip route is kept on the phone and sent when the connection is back, and a photo that did not upload can be sent again.",
      },
      {
        question: "Can the team claim food, stay and toll?",
        answer:
          "Yes. One claim can hold several expenses, each with its own category, date, amount and bills. You decide the categories, the limits and when a bill is needed.",
      },
      {
        question: "Is the app available for Android and iPhone?",
        answer: "Yes, for both. The office can also see and approve everything in the browser.",
      },
    ],
    relatedSlugs: ["solar-hr-payroll", "solar-order-management", "solar-delivery-route-planning"],
    guideSlug: "solar-site-survey-software-india",
  },
  {
    slug: "solar-hr-payroll",
    title: "HR, Attendance & Payroll",
    metaTitle: "HR and Payroll Software for Solar Companies",
    metaDescription:
      "Attendance with selfie punch, leave approval, monthly payroll, salary slips, HR letters and hiring for solar companies, in the same system as your projects.",
    keywords: [
      "HR software for solar companies",
      "attendance and payroll software India",
      "selfie attendance app",
      "HRMS for EPC companies",
    ],
    headline: "Attendance, Leave and Payroll for Solar Teams",
    summary:
      "Site teams punch in from the phone with a selfie. Leave, late marks and penalties go into the monthly payroll, and hiring, letters and policies stay with the employee record.",
    businessPurpose:
      "Pay salaries from correct attendance, answer leave questions quickly, and keep joining papers in one place.",
    capabilities: [
      "Punch in and out on the phone with a selfie, breaks and automatic punch out",
      "Monthly attendance with present days, half days, late marks and working hours",
      "Correction requests with approval by the manager and then HR",
      "Leave types, balance, holidays and compensatory off",
      "Monthly payroll with salary days, deductions, slips and payout report",
      "Salary structure for each employee, with Excel import for the whole team",
      "Nine HR letters on your letterhead, such as offer, appointment and increment",
      "Hiring board from Applied to Joined, with interviews, scorecards and offer letter",
      "Announcements and policies for the whole team",
    ],
    howItWorks: [
      "Add departments, designations and employees, or import them",
      "Set shift, week-off, leave types and holidays",
      "The team punches in from the phone and applies for leave",
      "Managers and HR approve corrections and leave",
      "Run the payroll for the month, check it and share the salary slips",
    ],
    screenshots: [
      {
        src: "/platform/attendance-monthly.png",
        alt: "Monthly attendance summary with present days, late marks and working hours in techHind",
      },
      {
        src: "/platform/payroll-run.png",
        alt: "Monthly payroll with salary days, deductions and net pay in techHind",
      },
      {
        src: "/platform/candidate-pipeline.png",
        alt: "Hiring board with candidates from applied to selected in techHind",
      },
    ],
    phoneScreens: [
      {
        src: "/platform/app-punch.png",
        alt: "Punch in screen of the techHind phone app",
        caption: "Punch in with a selfie and location",
      },
      {
        src: "/platform/app-timesheet.png",
        alt: "Monthly timesheet of an employee in the techHind phone app",
        caption: "Each person sees their own month",
      },
    ],
    note:
      "HR and payroll is an optional add-on at extra cost. Tell us your team size, and we will agree the price with you on a call.",
    faqs: [
      {
        question: "Is HR and payroll part of every plan?",
        answer:
          "No. It is an optional add-on at extra cost. We agree the price with you on a call before you start.",
      },
      {
        question: "Can people punch in when location is off?",
        answer:
          "For attendance only, yes. The selfie is saved, and the location is added when it is allowed. Duty tracking needs the location.",
      },
      {
        question: "How does it handle PF, ESI and professional tax?",
        answer:
          "You enter the amounts in the salary structure of each employee, and the payroll deducts them every month. It does not calculate income tax (TDS), and your accountant still files the returns.",
      },
      {
        question: "Can candidates apply themselves?",
        answer:
          "Yes. You can share a form link. The candidate fills in the details, and the entry appears on the hiring board.",
      },
    ],
    relatedSlugs: ["solar-field-team-app", "solar-order-management", "solar-payment-tracking"],
  },
];

export function getFeatureBySlug(slug: string): PlatformFeature | undefined {
  return platformFeatures.find((f) => f.slug === slug);
}

export const featureSlugs = platformFeatures.map((f) => f.slug);
