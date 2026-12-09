import type { Dict } from "./types";

const en: Dict = {
  locale: "en",
  seo: {
    title: "High Level — Web Design & Development Studio in Skopje",
    ogTitle: "High Level — This is what digital looks like.",
    description:
      "High Level is a digital studio in Skopje, North Macedonia. We design and build websites, web and mobile apps, eCommerce, AI automation and brand identities for clients across Europe and the Balkans.",
    ogLocale: "en_US",
  },
  hero: {
    headline: "This is what digital looks like.",
    subline:
      "A full-service digital studio building the work people actually remember.",
    intro:
      "We build websites, applications, and intelligent systems for brands that refuse to blend in.",
    scrollCue: "↓ scroll",
  },
  stats: [
    { value: 40, suffix: "+", label: "Projects delivered" },
    { value: 97, suffix: "%", label: "Client satisfaction" },
    { value: 24, suffix: "/7", label: "Support" },
    { value: 7, suffix: "", label: "Disciplines" },
  ],
  servicesHeading: "Our services:",
  services: [
    {
      number: "01",
      title: "Website Design & Development",
      short: "Websites",
      description:
        "High-craft marketing sites engineered for speed, motion, and conversion — designed to the pixel, shipped to last.",
      tags: ["Design", "Front-end", "CMS"],
    },
    {
      number: "02",
      title: "Web & Mobile Applications",
      short: "Software",
      description:
        "Product-grade web and mobile apps with robust architecture, clean interfaces, and scalable foundations.",
      tags: ["Product", "React", "API"],
    },
    {
      number: "03",
      title: "Social Media Management",
      short: "Social Media",
      description:
        "Always-on content, art direction, and growth strategy that keeps your brand sharp across every feed.",
      tags: ["Content", "Strategy", "Growth"],
    },
    {
      number: "04",
      title: "eCommerce Experiences",
      short: "eCommerce",
      description:
        "Storefronts that sell — fast, frictionless checkout flows built on platforms that scale with your catalogue.",
      tags: ["Shopify", "Checkout", "CRO"],
    },
    {
      number: "05",
      title: "AI Agents & Automation",
      short: "Automation",
      description:
        "Intelligent agents and workflow automation that remove busywork and put your operations on autopilot.",
      tags: ["LLM", "Workflows", "Ops"],
    },
    {
      number: "06",
      title: "CRM & Business Systems",
      short: "Systems",
      description:
        "Custom CRM and internal systems that connect your tools, data, and teams into one source of truth.",
      tags: ["CRM", "Integrations", "Data"],
    },
    {
      number: "07",
      title: "Brand Design & Identity",
      short: "Branding",
      description:
        "Distinctive identity systems — logo, type, motion, and guidelines — that make brands impossible to ignore.",
      tags: ["Identity", "Systems", "Guidelines"],
    },
  ],
  approachHeading: "We deliver solutions, not just deliverables.",
  approach: [
    {
      number: "01",
      title: "Strategy first",
      description:
        "Every engagement starts with the business goal, not the design tool. We map the problem before we touch a pixel.",
    },
    {
      number: "02",
      title: "Designed to the pixel",
      description:
        "Obsessive craft in type, spacing, and motion. The details are the difference between forgettable and unforgettable.",
    },
    {
      number: "03",
      title: "Engineered to scale",
      description:
        "Clean, maintainable code and architecture that holds up as your traffic, team, and ambitions grow.",
    },
    {
      number: "04",
      title: "AI-ready by default",
      description:
        "We build with intelligence baked in: automation, agents, and data flows that keep you ahead of the curve.",
    },
    {
      number: "05",
      title: "A partnership after launch",
      description:
        "Launch is the start, not the finish. We stay on as a long-term partner to iterate, measure, and grow.",
    },
  ],
  work: {
    heading: "See our work.",
    cta: "Open the portfolio",
    href: "https://work.highlevel.mk",
  },
  contact: {
    heading: "Let's build something worth showing.",
    successMessage: "Message received. We'll be in touch within 24 hours.",
    labels: { name: "Name", email: "Email", message: "Message" },
    errors: {
      nameRequired: "Name is required.",
      emailRequired: "Email is required.",
      emailInvalid: "Enter a valid email.",
      messageRequired: "Message is required.",
    },
    sendError:
      "Something went wrong sending your message. Please try again or reach us directly at mkhighlevel@gmail.com.",
    sending: "Sending…",
    send: "Send message",
  },
  footer: {
    logo: "High Level",
    blurb:
      "A full-service digital studio in Skopje, North Macedonia. We build the work people actually remember.",
    navigateLabel: "Navigate",
    contactLabel: "Contact",
    languageLabel: "Language",
    closeLabel: "Close",
    links: [
      { label: "Work", href: "#work" },
      { label: "Approach", href: "#approach" },
      { label: "Start a project", href: "#contact" },
      { label: "Blog", href: "/blog" },
      { label: "Instagram", href: "https://instagram.com/highlevel.mk" },
      { label: "X", href: "https://x.com/highlevelmk" },
    ],
    contactLines: [
      "mkhighlevel@gmail.com",
      "+389 77 703 222",
      "@highlevel.mk",
      "Skopje, North Macedonia",
    ],
    copyright: "© 2026 High Level",
    legalLinks: [
      { label: "Privacy", key: "privacy" },
      { label: "Terms", key: "terms" },
      { label: "Cookies", key: "cookies" },
    ],
  },
  legalPolicies: {
    privacy: {
      title: "Privacy Policy",
      paragraphs: [
        "We respect your privacy. This site collects only the information you choose to share with us.",
        "When you submit the contact form, we receive your email address so we can respond to your inquiry. We do not sell or share your data with third parties.",
        "We may use privacy-respecting analytics to understand how the site is used. No personally identifying information is stored.",
        "You can request access to, correction of, or deletion of your data at any time by emailing mkhighlevel@gmail.com.",
      ],
    },
    terms: {
      title: "Terms of Service",
      paragraphs: [
        "By using this website, you agree to the following terms.",
        "All content, design, and code on this site are the property of High Level unless otherwise stated. You may not reproduce it without written permission.",
        "Project work is governed by a separate signed agreement. Nothing on this site constitutes a binding offer of services.",
        "This site is provided \"as is\". We are not liable for any damages arising from its use.",
      ],
    },
    cookies: {
      title: "Cookie Policy",
      paragraphs: [
        "We use a minimal set of cookies to keep the site functional and to understand aggregate usage.",
        "Required for the site to operate correctly. These cannot be switched off.",
        "Help us measure performance anonymously. You can block these in your browser settings at any time.",
      ],
    },
  },
};

export default en;
