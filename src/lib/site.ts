/** Business facts for the whole site. Only the owner may supply these. Never guess a value: leave it null. */
export const site = {
  name: "SalarySaathi",
  url: "https://salary.whishpertales.store",
  description:
    "SalarySaathi is an Android app for small businesses in India. Mark attendance, track advances and expenses, run monthly payroll and share PDF payslips.",
  email: "Govindtiwari1998@gmail.com",
  phone: "+91 79036 03102",
  phoneHref: "tel:+917903603102",
  address: "Hazaribagh, Jharkhand 825301, India",
  /** Legal or trade name exactly as on the PAN or bank account. Razorpay needs it. Null until the owner gives it. */
  legalName: null as string | null,
  /** Google Play listing. Null until the app is public, then every main button links to it. */
  playStoreUrl: null as string | null,
  /** The payment server accepts Razorpay test keys only. Set true after live payments are tested. */
  paidPlansOnSale: false,
  policiesUpdated: "16 December 2026",
} as const;

/** The name used in policies. */
export const operatorName = site.legalName ?? site.name;

/** The main call to action. It points to Google Play when the listing exists, else to the access request form. */
export const primaryCta = site.playStoreUrl
  ? { label: "Get the Android app", href: site.playStoreUrl }
  : { label: "Request the app", href: "/contact?topic=access" };

export const mainNav = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Help", href: "/help" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const policyNav = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms and conditions", href: "/terms" },
  { label: "Refunds and cancellation", href: "/refunds" },
  { label: "Delivery of service", href: "/delivery" },
  { label: "Delete your data", href: "/delete-data" },
];
