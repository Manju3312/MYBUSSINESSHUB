export const BUSINESS_INFO = {
  brandName: "SMA Business Hub",
  intendedDomain: "https://www.smabusinesshub.com",
  intendedDomainDisplay: "www.smabusinesshub.com",
  proprietor: "Srinu",
  proprietorTitle: "Proprietor",
  phoneDisplay: "+91 77999 99449",
  phoneHref: "tel:+917799999449",
  whatsappNumber: "917799999449",
  email: "smapowersolutions@gmail.com",
  emailHref: "mailto:smapowersolutions@gmail.com",
  address: {
    line1: "H.No. 2-1/4, Hanumannagar, Rekurthi",
    city: "Karimnagar",
    state: "Telangana",
    country: "India",
    full: "H.No. 2-1/4, Hanumannagar, Rekurthi, Karimnagar, Telangana, India",
  },
  divisions: {
    financial: {
      name: "SMA Financial Services",
      tagline: "Your Concern is Our Priority.",
      summary:
        "Facilitating enquiries for personal, business, housing, property, vehicle, and industrial finance as well as vehicle insurance across India.",
      href: "/financial-services",
    },
    solar: {
      name: "SMA Power Solutions",
      tagline: "Towards Smart & Save Smart. Go Solar, Go Green.",
      summary:
        "Providing rooftop solar product, installation, payment option, and PM Surya Ghar subsidy guidance enquiries.",
      href: "/power-solutions",
    },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export interface FinancialServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  detailDescription: string;
  enquiryHighlights: string[];
  iconName:
    | "User"
    | "Briefcase"
    | "Home"
    | "Building2"
    | "Car"
    | "MapPin"
    | "Cog"
    | "Factory"
    | "FolderKanban"
    | "Landmark"
    | "ShieldCheck";
}

export const FINANCIAL_SERVICES: FinancialServiceItem[] = [
  {
    id: "personal-loans",
    title: "Personal Loans",
    shortDescription:
      "Explore funding for personal requirements and planned expenses.",
    detailDescription:
      "Discuss personal loan enquiries for family milestones, medical needs, education, or planned household expenses with guidance on lender requirements.",
    enquiryHighlights: [
      "Salaried and self-employed enquiry guidance",
      "Documentation checklist overview",
      "Subject to lender eligibility and approval",
    ],
    iconName: "User",
  },
  {
    id: "business-loans",
    title: "Business Loans",
    shortDescription:
      "Discuss working capital, expansion and business funding options.",
    detailDescription:
      "Explore financing avenues for working capital, inventory, cash-flow support, and business expansion tailored to your enterprise profile.",
    enquiryHighlights: [
      "Working capital and expansion enquiries",
      "Proprietorship, partnership, and company profiles",
      "Terms determined by participating lenders",
    ],
    iconName: "Briefcase",
  },
  {
    id: "housing-loans",
    title: "Housing Loans",
    shortDescription:
      "Explore home purchase, construction and eligible housing finance.",
    detailDescription:
      "Get structured guidance on housing finance enquiries for ready-to-move homes, self-construction, or home improvement subject to property and income norms.",
    enquiryHighlights: [
      "Home purchase and self-construction enquiries",
      "Property and income documentation review",
      "Tenure and interest options set by lenders",
    ],
    iconName: "Home",
  },
  {
    id: "mortgage-loans",
    title: "Mortgage Loans",
    shortDescription:
      "Discuss secured funding against eligible property.",
    detailDescription:
      "Explore Loan Against Property (LAP) enquiries for residential or commercial properties to support business or personal capital needs.",
    enquiryHighlights: [
      "Residential and commercial property enquiries",
      "Valuation and title-document overview",
      "Sanction subject to legal and technical checks",
    ],
    iconName: "Building2",
  },
  {
    id: "car-used-car-loans",
    title: "Car & Used Car Loans",
    shortDescription:
      "Explore finance for new and pre-owned cars.",
    detailDescription:
      "Discuss vehicle finance options for new passenger cars as well as eligible pre-owned vehicles with clarity on down payment and repayment structures.",
    enquiryHighlights: [
      "New and pre-owned passenger car enquiries",
      "Vehicle valuation and age criteria overview",
      "Provider-specific terms and conditions",
    ],
    iconName: "Car",
  },
  {
    id: "open-plot-purchase-mortgage",
    title: "Open Plot Purchase & Mortgage",
    shortDescription:
      "Discuss purchase finance and eligible loans against land.",
    detailDescription:
      "Enquire about financing for approved residential plot purchases or eligible mortgage options against clear-title land parcels.",
    enquiryHighlights: [
      "Approved layout and title clarity review",
      "Plot purchase and land mortgage enquiries",
      "Subject to lender location and policy norms",
    ],
    iconName: "MapPin",
  },
  {
    id: "machinery-loans",
    title: "Machinery Loans",
    shortDescription:
      "Explore equipment and machinery funding requirements.",
    detailDescription:
      "Discuss equipment finance for manufacturing units, workshops, and service businesses looking to acquire or upgrade machinery.",
    enquiryHighlights: [
      "New and eligible industrial equipment enquiries",
      "Quotation and business vintage overview",
      "Terms governed by lender assessment",
    ],
    iconName: "Cog",
  },
  {
    id: "msme-industrial-loans",
    title: "MSME & Industrial Loans",
    shortDescription:
      "Discuss micro, small, medium enterprise and industrial finance.",
    detailDescription:
      "Explore credit and term-loan enquiries for MSMEs, manufacturing plants, traders, and industrial enterprises across India.",
    enquiryHighlights: [
      "Term loans and working capital enquiries",
      "Udyam registration and financial review",
      "Subject to lender credit appraisal",
    ],
    iconName: "Factory",
  },
  {
    id: "project-funding",
    title: "Project Funding",
    shortDescription:
      "Discuss project requirements, documentation and financing routes.",
    detailDescription:
      "Structured enquiry support for capital-intensive projects, covering project report readiness, promoter contribution, and institutional financing routes.",
    enquiryHighlights: [
      "Project report and feasibility discussion",
      "Capital expenditure and term-finance routes",
      "Institutional evaluation and terms apply",
    ],
    iconName: "FolderKanban",
  },
  {
    id: "pmegp-mudra-loans",
    title: "PMEGP & MUDRA Loans",
    shortDescription:
      "Provide programme-related enquiry guidance subject to current scheme and lender criteria.",
    detailDescription:
      "Guidance on understanding eligibility, project requirements, and application steps for PMEGP and MUDRA programmes, subject to prevailing government and bank rules.",
    enquiryHighlights: [
      "Scheme overview and eligibility orientation",
      "Micro-enterprise and self-employment focus",
      "Approval strictly per scheme & bank criteria",
    ],
    iconName: "Landmark",
  },
  {
    id: "vehicle-insurance",
    title: "Vehicle Insurance",
    shortDescription:
      "Discuss insurance options for private cars and commercial vehicles through appropriate providers.",
    detailDescription:
      "Enquire about third-party and comprehensive coverage options for private cars and commercial vehicles through appropriate insurance providers.",
    enquiryHighlights: [
      "Private and commercial vehicle cover enquiries",
      "Policy renewal and add-on discussion",
      "Coverage issued by respective insurers",
    ],
    iconName: "ShieldCheck",
  },
];

export const SOLAR_BRAND_OPTIONS = [
  {
    name: "Waaree",
    note: "Solar PV module options listed on SMA service portfolio, subject to availability.",
  },
  {
    name: "Adani Solar",
    note: "Solar module options listed on SMA service portfolio, subject to availability.",
  },
  {
    name: "Tata Power",
    note: "Solar product options listed on SMA service portfolio, subject to availability.",
  },
  {
    name: "Reliance New Energy",
    note: "Solar product options listed on SMA service portfolio, subject to availability.",
  },
  {
    name: "Luminous Solar",
    note: "Solar inverter and system options listed on SMA service portfolio, subject to availability.",
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What services does SMA Business Hub offer?",
    answer:
      "SMA Business Hub brings together two divisions under one roof: SMA Financial Services (loan and vehicle insurance enquiries across India) and SMA Power Solutions (rooftop solar product, installation, payment option, and PM Surya Ghar subsidy guidance enquiries).",
  },
  {
    question: "How do I start a loan or solar enquiry with SMA Business Hub?",
    answer:
      "You can call Srinu directly at +91 77999 99449, send a WhatsApp enquiry, email smapowersolutions@gmail.com, or use the consultation form on our Contact page with your basic contact details and requirement.",
  },
  {
    question: "Does SMA Business Hub guarantee loan approval or specific interest rates?",
    answer:
      "No. SMA Business Hub provides enquiry and guidance support. Final interest rates, eligibility, repayment schedules, approvals, and insurance terms are determined solely by the participating lenders or providers.",
  },
  {
    question: "What is the PM Surya Ghar residential solar subsidy?",
    answer:
      "Under PM Surya Ghar: Muft Bijli Yojana, published central financial assistance rates are ₹30,000 for eligible 1 kW residential systems, ₹60,000 for 2 kW, and up to ₹78,000 for 3 kW or above. These figures are provisional and subject to current official guidelines at pmsuryaghar.gov.in, capacity limits, and approved eligibility. Commercial installations are not eligible for this residential subsidy.",
  },
  {
    question: "Where is SMA Business Hub located?",
    answer:
      "Our office is located at H.No. 2-1/4, Hanumannagar, Rekurthi, Karimnagar, Telangana, India. Financial enquiries are supported across India, and solar guidance is centred around Karimnagar and surrounding regions.",
  },
];

export const FINANCE_FAQS: FaqItem[] = [
  {
    question: "Who determines loan eligibility, interest rates, and approval?",
    answer:
      "All loan approvals, interest rates, processing fees, tenure options, and disbursement timelines are determined exclusively by the respective banks, NBFCs, or financial institutions based on their credit policies.",
  },
  {
    question: "What basic details are needed for an initial loan consultation?",
    answer:
      "For an initial consultation, only your name, contact number, city, and the type of funding you are exploring are needed. Do not submit Aadhaar, PAN, banking credentials, or OTPs on this website.",
  },
  {
    question: "Is the EMI estimator on this page a loan offer?",
    answer:
      "No. The EMI estimator uses the standard reducing-balance formula for illustrative planning only. Actual EMIs may differ and exclude processing fees, taxes, insurance, and other lender charges.",
  },
  {
    question: "Can I enquire about PMEGP, MUDRA, or MSME loans?",
    answer:
      "Yes. We provide programme-related enquiry guidance for PMEGP, MUDRA, and MSME/industrial finance so you can understand general requirements, subject to current scheme rules and lender criteria.",
  },
];

export const SOLAR_FAQS: FaqItem[] = [
  {
    question: "How do I know what solar system size suits my home or business?",
    answer:
      "Suitable system capacity and potential electricity savings depend on your roof area, shading, monthly electricity consumption, installation design, and applicable DISCOM tariff and net-metering rules. A site assessment helps determine the right fit.",
  },
  {
    question: "Are PM Surya Ghar subsidy amounts guaranteed?",
    answer:
      "No. Published central assistance rates (₹30,000 for 1 kW, ₹60,000 for 2 kW, and up to ₹78,000 at 3 kW or above) are provisional for eligible residential rooftop installations and depend on current official guidelines, portal approvals, and scheme conditions at pmsuryaghar.gov.in.",
  },
  {
    question: "Does the residential subsidy apply to commercial or industrial buildings?",
    answer:
      "No. The PM Surya Ghar: Muft Bijli Yojana central assistance applies only to eligible residential households, not to commercial or industrial solar installations.",
  },
  {
    question: "Are solar financing or EMI options available?",
    answer:
      "Solar payment and financing options can be discussed during your consultation. Availability, interest rates, and terms depend on the participating financing provider and applicant eligibility.",
  },
];

export const SERVICE_CATEGORY_OPTIONS = [
  ...FINANCIAL_SERVICES.map((s) => s.title),
  "Residential Rooftop Solar",
  "Commercial & Industrial Solar",
  "Solar Finance & EMI",
  "PM Surya Ghar Subsidy Guidance",
  "General Consultation",
] as const;
