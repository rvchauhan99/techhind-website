export const includedCapabilities = [
  "Purchasing",
  "Inventory Management",
  "Production / Assembly",
  "B2B Trading",
] as const;

export const pricingPlans = [
  {
    name: "Monthly Renewable",
    billingCycle: "monthly",
    monthlyPrice: 14999,
    cycleMonths: 1,
    userLimit: "Up to 200 users",
    description: "Pay month by month and stop when you want.",
    features: [
      ...includedCapabilities,
      "Lead-to-project lifecycle management",
      "Project tracking and task workflows",
      "Phone app, field trips and expense claims",
      "Delivery route planning",
      "Business reporting dashboard",
      "Priority support",
    ],
    limitations: [] as string[],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Quarterly Renewable",
    billingCycle: "quarterly",
    monthlyPrice: 14499,
    cycleMonths: 3,
    userLimit: "Up to 200 users",
    description: "A lower monthly cost, billed every three months.",
    features: [
      ...includedCapabilities,
      "Lead-to-project lifecycle management",
      "Project tracking and task workflows",
      "Phone app, field trips and expense claims",
      "Delivery route planning",
      "Business reporting dashboard",
      "Priority support",
    ],
    limitations: [] as string[],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Half-Year Renewable",
    billingCycle: "half-yearly",
    monthlyPrice: 13999,
    cycleMonths: 6,
    userLimit: "Up to 200 users",
    description: "A lower monthly cost, billed every six months.",
    features: [
      ...includedCapabilities,
      "Lead-to-project lifecycle management",
      "Project tracking and task workflows",
      "Phone app, field trips and expense claims",
      "Delivery route planning",
      "Business reporting dashboard",
      "Priority support",
    ],
    limitations: [] as string[],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Yearly Renewable",
    billingCycle: "yearly",
    monthlyPrice: 12999,
    cycleMonths: 12,
    userLimit: "Up to 200 users",
    description: "The lowest monthly cost, for teams ready to commit for a year.",
    features: [
      ...includedCapabilities,
      "Lead-to-project lifecycle management",
      "Project tracking and task workflows",
      "Phone app, field trips and expense claims",
      "Delivery route planning",
      "Business reporting dashboard",
      "Priority support",
    ],
    limitations: [] as string[],
    popular: true,
    cta: "Get Started",
  },
] as const;

export const pricingFaqItems = [
  {
    question: "Can I change plans later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes, all plans come with a 14-day free trial. No credit card required to start.",
  },
  {
    question: "Is HR and payroll included?",
    answer:
      "HR and payroll is switched on for your company on request. Tell us your team size in the demo, and we will confirm the setup and the terms before you start.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, UPI, and bank transfers for enterprise plans.",
  },
] as const;
