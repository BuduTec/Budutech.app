export type ServicePackage = {
  name: "Basic" | "Premium";
  price: string;
  description: string;
  includes: string[];
};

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
  packages?: ServicePackage[];
};

export const services: Service[] = [
  {
    slug: "business-name-registration",
    title: "Business Name Registration in Nigeria",
    shortTitle: "Business Name Registration",
    region: "Nigeria",
    category: "Business Registration",
    description: "Your hustle has a name. Now make it official. Register your Business Name and start building a recognised business identity you can use as you grow.",
    audience: "People starting a business, entrepreneurs already selling through WhatsApp or Instagram, freelancers and small business owners who want a proper business identity.",
    price: "From ₦34,999",
    popular: true,
    packages: [
      {
        name: "Basic",
        price: "₦34,999",
        description: "Get your business name officially registered with the core documents you need to start operating professionally.",
        includes: [
          "Business Name Registration",
          "CAC Certificate of Registration",
          "Certified Status Report",
          "Tax Identification Number (TIN)",
          "Business Grants Alert Access"
        ]
      },
      {
        name: "Premium",
        price: "₦45,000",
        description: "Everything in Basic, plus the digital presence and professional branding support to help your business look established.",
        includes: [
          "Everything in Basic",
          "Google Business Profile Setup & Optimization",
          "Professional Business Letterhead Design"
        ]
      }
    ],
    includes: ["CAC incorporation documentation", "JTB TIN", "Status documentation", "Registration guidance"],
    process: ["Choose your package", "Submit your details and documents", "We process the registration", "Receive your registration documents"],
    faqs: [
      { q: "How long does registration take?", a: "Processing time depends on CAC workflow, name availability and document completeness. We keep you updated through the process." },
      { q: "Can I upgrade later?", a: "Yes. A business name can be considered for conversion or restructuring when your business grows and your circumstances require it." }
    ]
  },
  {
    slug: "limited-company-registration",
    title: "Limited Company Registration in Nigeria",
    shortTitle: "Limited Company Registration",
    region: "Nigeria",
    category: "Business Registration",
    description: "If you are building something serious, give it a serious structure. Register a Nigerian Limited Liability Company for a business you want to grow, work with bigger organisations and build beyond yourself.",
    audience: "Founders, startups, existing business owners, SMEs and entrepreneurs preparing for bigger clients, contracts, partnerships or long-term growth.",
    price: "From ₦65,000",
    popular: true,
    packages: [
      {
        name: "Basic",
        price: "₦65,000",
        description: "A solid corporate foundation with the essential incorporation and tax documents.",
        includes: [
          "Certificate of Incorporation",
          "Certified Status Report",
          "Memorandum & Articles of Association (MEMART)",
          "Tax Identification Number (TIN)",
          "Business Grants Alert Access"
        ]
      },
      {
        name: "Premium",
        price: "₦84,999",
        description: "Everything in Basic, plus professional business presence and branding support.",
        includes: [
          "Everything in Basic",
          "Google Business Profile Setup & Optimization",
          "Professional Business Letterhead Design"
        ]
      }
    ],
    includes: ["CAC incorporation", "Corporate documentation", "JTB TIN", "Registration guidance"],
    process: ["Choose your package", "Provide shareholder/director information", "Prepare and file documents", "Receive company documents"],
    faqs: [
      { q: "Who should register a limited company?", a: "It is commonly suitable for businesses that want a corporate structure, clearer separation between the company and its owners, or room to scale." }
    ]
  },
  {
    slug: "ngo-incorporated-trustees",
    title: "NGO / Incorporated Trustees Registration",
    shortTitle: "NGO Registration",
    region: "Nigeria",
    category: "Business Registration",
    description: "Turn your cause into a recognised organisation. Get structured support for registering a church, foundation, association, charity or community organisation through the appropriate Incorporated Trustees process.",
    audience: "Churches, foundations, charities, associations, community groups and social impact organisations that want a recognised structure and proper documentation.",
    price: "From ₦130,000",
    packages: [
      {
        name: "Basic",
        price: "₦130,000",
        description: "Core registration processing and documentation for your NGO, church, association or organisation.",
        includes: [
          "Name Availability Search",
          "CAC Registration Processing",
          "Certificate of Incorporation",
          "Certified Constitution",
          "Certified Trustees Documentation",
          "Registration Guidance",
          "Tax Identification Number",
          "Newspaper Publication"
        ]
      },
      {
        name: "Premium",
        price: "₦180,000",
        description: "Everything in Basic, plus professional presentation, digital presence and SCUML support where applicable.",
        includes: [
          "Everything in Basic",
          "Professional NGO Letterhead Design",
          "Google Business Profile Setup (where applicable)",
          "Basic Digital Presence Consultation",
          "SCUML Certificate"
        ]
      }
    ],
    includes: ["Registration guidance", "Documentation support", "Filing coordination", "Post-registration guidance"],
    process: ["Choose your package", "Discuss your organisation and prepare documents", "Submit and monitor the process", "Receive your registration documents"],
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
    slug: "us-company-registration",
    title: "US Company Registration",
    shortTitle: "US Company Registration",
    region: "United States",
    category: "International Incorporation",
    description: "Explore US company formation options for international founders who want to establish a US business presence.",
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
