export const site = {
  name: "BuduTech Services LTD",
  shortName: "BuduTech",

  description:
    "BuduTech helps Nigerian entrepreneurs and growing businesses establish, digitise, develop and scale through corporate services, digital technology, practical education and business solutions.",

  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://www.budutech.app",

  blogUrl:
    process.env.NEXT_PUBLIC_BLOG_URL ||
    "https://blog.budutech.app",

  academyUrl:
    process.env.NEXT_PUBLIC_ACADEMY_URL ||
    "https://academy.budutech.app",

  whatsapp: "2349027591229",

  phone: "+234 902 759 1229",

  email:
    process.env.NEXT_PUBLIC_EMAIL ||
    "info@budutech.app",

  rcNumber: "9626592",

  founder: "Elu Buduka Emmanuel",
  location: "Port Harcourt, Rivers State, Nigeria",
  complianceEmail: "compliance@budutech.app",

  locations: [
    "Nigeria",
    "United Kingdom",
    "United States",
  ],

  socials: {
    facebook: "https://facebook.com/budutech",
    instagram: "https://instagram.com/budutech",
    linkedin: "https://linkedin.com/company/budutech",
  },

  google: {
    profile:
      "https://g.page/r/CZvbDAseY6mOEBM",

    review:
      "https://g.page/r/CZvbDAseY6mOEBM/review",
  },
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
