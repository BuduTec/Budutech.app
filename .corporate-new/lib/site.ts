export const site = {
  name: "BuduTech Services LTD",
  shortName: "BuduTech",

  description:
    "BuduTech helps entrepreneurs and organisations register, formalise, digitise and grow businesses in Nigeria, the UK and the USA.",

  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://budutech.app",

  blogUrl:
    process.env.NEXT_PUBLIC_BLOG_URL ||
    "https://blog.budutech.app",

  whatsapp:
    process.env.NEXT_PUBLIC_WHATSAPP ||
    "2349027591229",

  phone:
    process.env.NEXT_PUBLIC_PHONE ||
    "+2349027591229",

  email:
    process.env.NEXT_PUBLIC_EMAIL ||
    "hello@budutech.app",

  rcNumber: "9626592",

  founder: "Emmanuel Buduka",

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
