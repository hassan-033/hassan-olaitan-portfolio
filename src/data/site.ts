export const site = {
  name: "Hassan Olaitan",
  positioning: ["Engineer", "Researcher", "Builder", "Entrepreneur"],
  /** Internal guiding line. Not a slogan to repeat on every page. */
  philosophy: "Think beyond. Build what matters. Lead with purpose.",
  description:
    "Engineer, researcher, builder and entrepreneur working on AI systems, software and computational science.",
  themeColor: "#ffffff",
  /** TODO: set the production URL before launch (used for metadata, sitemap, Open Graph). */
  url: "https://example.com",
  location: "Kaduna, Nigeria",
  contact: {
    email: "hassanolaitan033@gmail.com",
    linkedin: "https://www.linkedin.com/in/hassan-olaitan-bb4395337/",
    github: "https://github.com/hassan-033",
  },
  dimensions: ["Science", "Engineering", "Entrepreneurship", "Leadership", "Legacy"],
  nav: [
    { href: "/work", label: "Work" },
    { href: "/experience", label: "Experience" },
    { href: "/research", label: "Research" },
    { href: "/ventures", label: "Ventures" },
    { href: "/thinking", label: "Thinking" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;
