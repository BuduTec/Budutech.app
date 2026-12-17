export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  region: "Nigeria" | "United Kingdom" | "United States" | "Global";
  category: string;
  description: string;
  audience: string;
  price?: string;
  popular?: boolean;
  includes: string[];
  process: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "business-name-registration",
    title: "Business Name Registration in Nigeria",
    shortTitle: "Business Name Registration",
    region: "Nigeria",
    category: "Business Registration",
    description: "Formalise your business with a CAC-registered business name and the core documentation you need to operate with greater confidence.",
    audience: "Entrepreneurs, freelancers, small businesses and founders starting in Nigeria.",
    price: "From ₦34,999",
    popular: true,
    includes: ["Business Name Registration", "CAC Certificate of Registration", "Certified Status Report", "Tax Identification Number (TIN)", "Business Grants Alert Access"],
    process: ["Choose your structure", "Submit your details and documents", "We process the registration", "Receive your registration documents"],
    faqs: [
      { q: "How long does registration take?", a: "Processing time depends on CAC workflow, name availability and document completeness. We keep you updated through the process." },
      { q: "Can I upgrade later?", a: "Yes. A business name can be considered for conversion or restructuring when your business grows and your circumstances require it." }
    ]
  },
  {
    slug: "limited-liability-company-registration",
    title: "Limited Liability Company Registration in Nigeria",
    shortTitle: "Limited Liability Company Registration",
    region: "Nigeria",
    category: "Business Registration",
    description: "Register a Nigerian limited liability company and establish a stronger corporate structure for growth, contracts and credibility.",
    audience: "Founders, startups, SMEs and organisations that need a corporate structure.",
    price: "₦65,000 Basic · ₦84,999 Premium",
    popular: true,
    includes: ["Certificate of Incorporation", "Certified Status Report", "Memorandum & Articles of Association (MEMART)", "Tax Identification Number (TIN)", "Business Grants Alert Access"],
    process: ["Select company structure", "Provide shareholder/director information", "Prepare and file documents", "Receive company documents"],
    faqs: [
      { q: "Who should register a limited company?", a: "It is commonly suitable for businesses that want a corporate structure, clearer separation between the company and its owners, or room to scale." }
    ]
  },
  {
    slug: "ngo-church-association-registration",
    title: "NGO, Church & Association Registration in Nigeria",
    shortTitle: "NGO Registration",
    region: "Nigeria",
    category: "Business Registration",
    description: "Set up an organisation through the appropriate incorporated trustees process with structured guidance from start to finish.",
    audience: "Founders of NGOs, associations, faith-based organisations and community organisations.",
    price: "₦130,000 Basic · ₦180,000 Premium",
    includes: ["Name Availability Search", "CAC Registration Processing", "Certificate of Incorporation", "Certified Constitution", "Certified Trustees Documentation", "Registration Guidance", "Tax Identification Number (TIN)", "Newspaper Publication"],
    process: ["Discuss your organisation", "Prepare trustees and objectives", "Prepare required publications/documents", "Submit and monitor the process"],
    faqs: []
  },
  {
    slug: "uk-company-registration",
    title: "UK Company Registration",
    shortTitle: "UK Company Registration",
    region: "United Kingdom",
    category: "International Incorporation",
    description: "Launch a UK company with a structured incorporation service designed for founders in Nigeria, Africa and the diaspora.",
    audience: "African founders, international entrepreneurs, freelancers and businesses entering the UK market.",
    price: "Custom quote",
    popular: true,
    includes: ["UK incorporation guidance", "Company formation documentation", "Business structure guidance", "Post-incorporation guidance"],
    process: ["Choose the appropriate structure", "Provide founder/director details", "Prepare formation information", "Submit and deliver company documents"],
    faqs: [
      { q: "Do I need to live in the UK?", a: "Not necessarily. Requirements depend on the company structure and the services you need. We assess your situation before recommending the setup." }
    ]
  },
  {
    slug: "us-llc-registration",
    title: "US LLC Registration for Non-US Residents",
    shortTitle: "US LLC Registration",
    region: "United States",
    category: "International Incorporation",
    description: "Explore US LLC formation options for international founders who want to establish a US business presence.",
    audience: "African founders, international entrepreneurs, digital businesses and startups.",
    price: "Custom quote",
    popular: true,
    includes: ["US formation guidance", "Entity selection guidance", "Formation coordination", "Post-formation guidance"],
    process: ["Assess your business needs", "Choose an appropriate state/entity", "Prepare formation information", "Coordinate filing and documentation"],
    faqs: [
      { q: "Which US state should I use?", a: "The right state depends on your business model, where you operate, compliance obligations and what you are trying to achieve. We help you evaluate the options." }
    ]
  },
  {
    slug: "annual-returns",
    title: "CAC Annual Returns & Compliance",
    shortTitle: "Annual Returns",
    region: "Nigeria",
    category: "Compliance",
    description: "Keep your Nigerian company or business up to date with required annual return filings and compliance support.",
    audience: "Existing Nigerian companies and registered businesses.",
    price: "Custom quote",
    includes: ["Status review", "Annual return filing", "Compliance guidance", "Filing confirmation"],
    process: ["Review your current status", "Identify outstanding filings", "Prepare information", "File and confirm"],
    faqs: []
  },
  {
    slug: "scuml-registration",
    title: "SCUML Registration",
    shortTitle: "SCUML Registration",
    region: "Nigeria",
    category: "Compliance",
    description: "Get structured support for SCUML registration and related documentation where your business activity requires it.",
    audience: "Businesses that fall within applicable DNFBP categories.",
    price: "Custom quote",
    includes: ["Eligibility review", "Documentation guidance", "Application support", "Status follow-up"],
    process: ["Assess eligibility", "Prepare documentation", "Submit application", "Monitor and provide updates"],
    faqs: []
  },
  {
    slug: "web-development",
    title: "Business Website Development",
    shortTitle: "Website Development",
    region: "Global",
    category: "Digital Business",
    description: "Build a professional web presence that supports trust, search visibility, lead generation and business growth.",
    audience: "SMEs, startups, professionals and organisations.",
    price: "Custom quote",
    includes: ["Responsive website", "SEO foundation", "Lead capture", "Deployment support"],
    process: ["Discovery", "Content and structure", "Design and development", "Testing and launch"],
    faqs: []
  },
  {
    slug: "ai-automation",
    title: "AI & Business Automation",
    shortTitle: "AI Automation",
    region: "Global",
    category: "Technology",
    description: "Identify repetitive processes and design practical AI-powered systems that save time and improve business operations.",
    audience: "Growing businesses, teams and founders looking to automate workflows.",
    price: "Custom quote",
    includes: ["Process discovery", "Automation design", "AI workflow implementation", "Training/documentation"],
    process: ["Audit your workflow", "Identify automation opportunities", "Design the system", "Implement and train"],
    faqs: []
  }
];
