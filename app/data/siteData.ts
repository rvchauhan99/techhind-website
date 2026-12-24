// Central data file for all dynamic website content
// Update this file to change content across the entire website

import {
  platformComparison,
  platformFaqs,
  platformModules,
  platformWorkflow,
  handbookPdfUrl,
} from "./platformHandbook";

export const siteData = {
  // Company Information
  company: {
    name: "techHind",
    shortName: "TH",
    tagline: "Solar Management System for Indian EPC companies.",
    description:
      "techHind Solar CRM is a complete Solar Management System for EPC companies, distributors, and integrators. It manages the full business journey — from marketing lead to installed project, payment collection, and after-sales service — including in-house kit assembly and warehouse production, in one platform built for the Indian solar market.",
    additionalInfo:
      "Sales, site, warehouse, production, accounts, service and HR teams work from one system. Each person sees the screens for their role, managers approve prices, payments and expenses, and documents such as quotations, invoices and warranty cards carry your own logo.",
  },

  // SEO & Metadata
  seo: {
    title: "techHind: Solar Management System for EPC Companies",
    description:
      "One system for Indian solar EPC companies: leads, site surveys, GST quotations, orders, stock, net meter and subsidy tracking, payments and service.",
    keywords: [
      "techHind",
      "solar management system",
      "solar management system India",
      "solar EPC management software",
    ],
    ogImage: "/og-image.png?v=20260805",
  },

  // Contact Information
  contact: {
    email: "contact@techhind.in",
    phone: "+91-8485949461",
    whatsapp: "+918485949461",
    address: "47,Ambica society, Vijapur, Gujarat, 382870, India",
    socialMedia: {
      linkedin: "https://linkedin.com/company/techhind",
      twitter: "https://twitter.com/techhind",
      facebook: "https://facebook.com/techhind",
    },
  },

  // Navigation
  navigation: {
    demoUrl: "https://demo.techhind.in/auth/preview",
    items: [
      {
        name: "Product",
        hasDropdown: true,
        href: "/features",
        subLinks: [
          { name: "All Features", href: "/features" },
          { name: "Lead Management", href: "/features/solar-lead-management" },
          { name: "Quotations", href: "/features/solar-quotation-software" },
          { name: "Order Management", href: "/features/solar-order-management" },
          { name: "Inventory", href: "/features/solar-inventory-software" },
          { name: "Production / Assembly", href: "/features/solar-production-assembly" },
          { name: "Delivery Route Planning", href: "/features/solar-delivery-route-planning" },
          { name: "B2B Trading", href: "/features/b2b-solar-trading" },
          { name: "Payment Tracking", href: "/features/solar-payment-tracking" },
          { name: "Service & Warranty", href: "/features/solar-service-warranty" },
          { name: "Field Team App", href: "/features/solar-field-team-app" },
          { name: "HR & Payroll", href: "/features/solar-hr-payroll" },
        ],
      },
      {
        name: "Resources",
        hasDropdown: true,
        href: "/blog",
        subLinks: [
          { name: "Blog", href: "/blog" },
          { name: "Solar CRM", href: "/solar-crm" },
          { name: "Solar CRM vs Zoho", href: "/solar-crm-vs-zoho" },
          { name: "Solar EPC Software", href: "/solar-epc-software" },
          { name: "FAQ", href: "/#faq" },
          { name: "Platform Handbook", href: handbookPdfUrl },
          { name: "Pricing", href: "/pricing" },
        ],
      },
      { name: "Pricing", hasDropdown: false, href: "/pricing" },
      { name: "About Us", hasDropdown: false, href: "/#about" },
      { name: "Contact", hasDropdown: false, href: "/#contact" },
    ],
    ctaButtons: {
      login: "Login",
      bookDemo: "Book a Demo",
      tryDemo: "Try Live Demo",
    },
  },

  // Hero Section
  hero: {
    banner: "Built for solar EPC companies",
    headline: {
      prefix: "One",
      highlight: "Solar Management System",
      suffix: "for EPC Companies",
    },
    subheadline:
      "Run every job from the first lead to the net meter, the last payment and after-sales service. Sales, site, warehouse and accounts work on the same customer record.",
    ctaButtons: {
      primary: "Book a Demo",
      secondary: "Try Live Demo",
    },
    featureHighlights: ["Residential", "Commercial", "Ground Mounted"],
    trustIndicators: ["14-day free trial", "No credit card", "Up to 200 users in every plan"],
    // Sample numbers for the picture in the hero. The card is labelled "Sample data".
    kpis: [
      { label: "Active Orders", value: "214", helper: "In progress", trend: "up", status: "green" },
      { label: "Project Value", value: "₹368.25L", helper: "Active orders", trend: "up", status: "blue" },
      { label: "Active Capacity", value: "840.8 kW", helper: "Under execution", trend: "up", status: "teal" },
      { label: "Completed Orders", value: "366", helper: "This year", trend: "neutral", status: "blue" },
      { label: "Completed Capacity", value: "1522.6 kW", helper: "Commissioned", trend: "up", status: "green" },
      { label: "Payment Outstanding", value: "143", helper: "Orders to follow up", trend: "down", status: "amber" },
    ],
    pipelinePreview: [
      { stage: "Estimate", value: 93, tone: "success" },
      { stage: "Planner", value: 45, tone: "info" },
      { stage: "Delivery", value: 53, tone: "info" },
      { stage: "Fabrication", value: 22, tone: "warning" },
    ],
    energyHighlights: [
      { label: "Monthly Installed", value: "620 kW", tone: "green" },
      { label: "Subsidy Pending", value: "5", tone: "amber" },
      { label: "Net Meter Pending", value: "2", tone: "blue" },
    ],
  },

  // Highlights Section
  highlights: {
    title: "Why Solar Companies Choose techHind",
    subtitle: "Built around the way Indian solar EPC teams work",
    items: [
      {
        icon: "☀️",
        stat: "Made for solar",
        title: "Solar fields and stages",
        description:
          "DISCOM, sanctioned load, scheme, roof type, net meter and subsidy are normal fields and stages. You do not have to build them yourself.",
        color: "from-[#00823b] to-[#1b365d]",
      },
      {
        icon: "🔄",
        stat: "End to end",
        title: "One customer record",
        description:
          "The inquiry becomes the quotation, the quotation becomes the order, and stock, payments and service stay on the same record.",
        color: "from-[#00823b] to-[#1b365d]",
      },
      {
        icon: "📱",
        stat: "Mobile app",
        title: "Ready for site teams",
        description:
          "Engineers record surveys, take photos, scan serial numbers, receive payments and claim expenses from their phone.",
        color: "from-[#00823b] to-[#1b365d]",
      },
    ],
  },

  // Features Section
  features: {
    title: "Everything You Need to Manage Your Solar Business",
    titleHighlight: "Manage Your Solar Business",
    description:
      "Sixteen connected modules, from leads and quotations to delivery routes, installation, stock, dealer sales, field trips, service and payroll.",
    items: platformModules.map(({ icon, title, description, subFeatures, slug }) => ({
      icon,
      title,
      description,
      subFeatures: [...subFeatures],
      slug,
    })),
  },

  // About Section
  about: {
    title: "Why Choose techHind?",
    subtitle:
      "We build one product, for one industry, and we work closely with the teams who use it.",
  },

  // Why techHind
  whyTechHind: {
    title: "techHind vs. Generic CRMs",
    subtitle:
      "A general CRM is good at contacts and deals. This is what a solar EPC company needs on top of that.",
    features: platformComparison,
  },

  // Process Flow
  processFlow: platformWorkflow,

  // FAQ
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Everything you need to know about techHind",
    items: [
      {
        question: "Is techHind built specifically for solar companies?",
        answer:
          "Yes. techHind is made for solar EPC companies, distributors and integrators in India. Leads, site surveys, quotations, orders, stock, net metering, subsidy and service all follow the steps of a solar project.",
      },
      {
        question: "Can my field engineers use techHind on mobile?",
        answer:
          "Yes. The techHind mobile app is made for field teams. Engineers can record surveys, take photos, scan serial numbers, update installations, receive payments, start trips and claim expenses. It runs on Android and iPhone, and needs an internet connection for most work.",
      },
      {
        question: "Does techHind generate GST quotations?",
        answer:
          "Yes. The quotation has separate fields for equipment, price, GST rate, discount and subsidy. A manager can approve it, and you share a PDF with your own logo.",
      },
      {
        question: "How long does it take to get started?",
        answer:
          "It depends on how much old data you want to bring in. We help you with the setup, data import and team training. You can start with a 14-day free trial, and no credit card is needed.",
      },
      {
        question: "Can techHind handle multiple branches or teams?",
        answer:
          "Yes. You can create branches, warehouses and roles. Each person sees only the screens and records that their role allows.",
      },
      {
        question: "Is my data secure?",
        answer:
          "techHind works over a secure HTTPS connection. Access depends on the role you give each user, and approvals show who took the decision. You can remove a user's access at any time.",
      },
      {
        question: "Does techHind work with WhatsApp?",
        answer:
          "Yes. techHind can send payment reminders to your customers through the WhatsApp Business platform, using approved message templates and your own WhatsApp Business number. Ask us about it during the demo.",
      },
      {
        question: "What kind of support do you provide?",
        answer:
          "You can reach us by phone and email. We also help with setup and train your team when you start.",
      },
      {
        question: "What is the price of techHind in India?",
        answer:
          "Plans start from ₹12,999 per month plus tax on the yearly plan. The monthly plan is ₹14,999 per month plus tax. Every plan has up to 200 users and a 14-day free trial, and covers sales, projects, stock, dealer sales, payments, service and the phone app. HR and payroll is an optional add-on at extra cost. See the pricing page for details.",
      },
      {
        question: "How is techHind different from a generic CRM?",
        answer:
          "A general CRM such as Zoho or HubSpot manages contacts and deals, and you can extend it with setup work and other apps. techHind already includes what happens after the sale in a solar company: site surveys, stock with serial numbers, delivery challans, installation, net meter and subsidy stages, dealer orders, payments and warranty claims.",
      },
      ...platformFaqs,
    ],
  },

  // Contact Section
  contactSection: {
    title: "Get in Touch",
    subtitle:
      "Tell us about your company and the part that takes the most time today. We will show you how it works in techHind.",
  },

  // Value Proposition
  valueProposition: {
    title: "What Changes When Everything Is in One Place",
    subtitle: "No separate sheets for sales, stock, sites and payments",
    benefits: [
      {
        title: "Fewer stuck projects",
        description:
          "See which orders have not moved, who owns the next step and which document is missing.",
      },
      {
        title: "Clear outstanding",
        description:
          "See what each customer still has to pay, split by direct payment, loan and post-dated cheque.",
      },
      {
        title: "Less typing",
        description:
          "Customer and system details move from the inquiry to the quotation, the order and the delivery challan.",
      },
      {
        title: "Numbers you can use",
        description:
          "Orders by stage, installed capacity, stock value and collections are ready on the dashboard.",
      },
    ],
  },

  // Use Cases
  useCases: {
    title: "Where techHind Fits",
    subtitle: "Start with the modules you need first, and add the others when your team is ready.",
    cases: [
      {
        title: "Residential Rooftop EPCs",
        description:
          "Many small jobs at the same time, each with a DISCOM file, a subsidy claim and a balance to collect.",
        features: ["Stage view for every order", "Net meter and subsidy tracking", "Payment follow-ups"],
      },
      {
        title: "Commercial and Multi-Branch EPCs",
        description: "Larger projects with more people, more warehouses and more approvals.",
        features: ["Branches and user roles", "Delivery routes and field trips", "Purchase orders and stock transfers"],
      },
      {
        title: "Distributors and Dealers",
        description: "Trading in panels and inverters, with or without your own installation work.",
        features: ["Dealer quotes, orders and invoices", "Stock with serial numbers", "Shipments and dealer outstanding"],
      },
    ],
  },

  // Footer
  footer: {
    links: {
      product: [
        { name: "Solar CRM", href: "/solar-crm" },
        { name: "Solar EPC Software", href: "/solar-epc-software" },
        { name: "All Features", href: "/features" },
        { name: "Lead Management", href: "/features/solar-lead-management" },
        { name: "Quotations", href: "/features/solar-quotation-software" },
        { name: "Order Management", href: "/features/solar-order-management" },
        { name: "Inventory", href: "/features/solar-inventory-software" },
        { name: "Production / Assembly", href: "/features/solar-production-assembly" },
        { name: "Delivery Route Planning", href: "/features/solar-delivery-route-planning" },
        { name: "B2B Trading", href: "/features/b2b-solar-trading" },
        { name: "Payment Tracking", href: "/features/solar-payment-tracking" },
        { name: "Service & Warranty", href: "/features/solar-service-warranty" },
        { name: "Field Team App", href: "/features/solar-field-team-app" },
        { name: "HR & Payroll", href: "/features/solar-hr-payroll" },
        { name: "Pricing", href: "/pricing" },
      ],
      company: [
        { name: "About Us", href: "/#about" },
        { name: "Contact", href: "/#contact" },
      ],
      resources: [
        { name: "Solar GST Calculator", href: "/tools/solar-gst-calculator" },
        { name: "Blog", href: "/blog" },
        { name: "Solar CRM vs Zoho", href: "/solar-crm-vs-zoho" },
        { name: "FAQ", href: "/#faq" },
        { name: "Platform Handbook", href: handbookPdfUrl },
      ],
      legal: ["Privacy Policy", "Terms & Conditions", "Data Deletion Instructions"],
    },
  },
};
