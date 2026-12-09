import type { ServicesCopy } from "./types";

const en: ServicesCopy = {
  locale: "en",
  section: "services",
  labels: {
    home: "Home",
    services: "Services",
    deliverables: "What you get",
    process: "How we work",
    faq: "Questions",
    portfolioHeading: "See the work.",
    portfolioText:
      "Websites, apps and brands we've built for clients across the Balkans and Europe.",
    portfolioCta: "Open the portfolio",
    otherServices: "Other services",
    startProject: "Start a project",
    eyebrow: "Service",
  },
  process: [
    {
      title: "Call & goals",
      text: "A short call about your business, your customers and what the project has to achieve.",
    },
    {
      title: "Plan & quote",
      text: "A clear scope, timeline and quote, so you know exactly what you're getting.",
    },
    {
      title: "Design & build",
      text: "We design, build and share progress as we go, with your feedback at every step.",
    },
    {
      title: "Launch & support",
      text: "We launch, measure and stay on as your partner to improve what's live.",
    },
  ],
  pages: {
    websites: {
      slug: "website-design",
      name: "Website design & development",
      metaTitle: "Website Design & Development in Skopje",
      metaDescription:
        "Custom website design and development from Skopje: fast, animated, SEO-ready sites in English, Macedonian and Albanian for clients across the Balkans and Europe.",
      h1: "Website design & development",
      intro: [
        "Your website is usually the first thing a customer sees. We design and build custom websites that load fast, look sharp on every screen and make it easy for visitors to get in touch, book or buy.",
        "No templates: every site is designed around your brand and your customers, then built on modern technology that stays fast and easy to update. We work from Skopje with businesses across North Macedonia, the Balkans and Europe, and we can build your site in English, Macedonian, Albanian or several languages at once.",
      ],
      deliverables: [
        "Custom design for desktop, tablet and phone",
        "Fast, modern build with smooth motion and animation",
        "SEO foundations: page titles, sitemap, structured data, share previews",
        "Multi-language versions (EN, MK, SQ and more)",
        "Contact forms, booking and integrations with your tools",
        "Hosting setup, launch and support after go-live",
      ],
      faqs: [
        {
          q: "How much does a website cost?",
          a: "Every website is quoted individually, because a one-page site and a multi-language site with booking are very different projects. After a short call you get a clear quote with everything listed.",
        },
        {
          q: "Can I edit the website myself?",
          a: "Yes. If you need to update text, images or news regularly, we set up an easy editor. If you'd rather not, we handle updates for you.",
        },
        {
          q: "Will my website show up on Google?",
          a: "Every site we build has the technical SEO foundations in place from day one: fast loading, correct titles and descriptions, a sitemap and structured data. We can also help with your Google Business Profile.",
        },
      ],
    },
    apps: {
      slug: "web-mobile-apps",
      name: "Web & mobile apps",
      metaTitle: "Web & Mobile App Development in Skopje",
      metaDescription:
        "Custom web and mobile app development: booking systems, client portals, dashboards and internal tools, built in Skopje for businesses across the Balkans and Europe.",
      h1: "Web & mobile app development",
      intro: [
        "When a website isn't enough, you need an app: a booking system, a client portal, a dashboard or an internal tool your team uses every day. We design and develop web and mobile applications that are fast, secure and easy to use.",
        "We handle the whole product, from interface design to databases, logins and integrations, and we build it so it can grow with your business instead of needing a rewrite in a year.",
      ],
      deliverables: [
        "Product planning and interface design",
        "Web apps that work on desktop and phone",
        "Logins, user roles and secure data storage",
        "Booking, payments, notifications and email flows",
        "Integrations with the tools you already use",
        "Maintenance, monitoring and new features after launch",
      ],
      faqs: [
        {
          q: "Do you build native iPhone and Android apps?",
          a: "We mostly build web apps that work on every device and can be installed on the phone's home screen. That's faster and more affordable for most businesses. If your project really needs an app-store app, we'll tell you in the first call.",
        },
        {
          q: "Who owns the app and the code?",
          a: "You do. When the project is paid, the code and the data belong to your business.",
        },
        {
          q: "Can you take over an existing app?",
          a: "Often, yes. We first review the existing code and tell you honestly whether it's better to improve it or rebuild.",
        },
      ],
    },
    ecommerce: {
      slug: "ecommerce",
      name: "eCommerce & online stores",
      metaTitle: "eCommerce & Online Store Development",
      metaDescription:
        "Online stores that sell: Shopify and custom eCommerce with fast checkout, payments and product management, built in Skopje for shops across the Balkans and Europe.",
      h1: "eCommerce & online stores",
      intro: [
        "An online store has one job: turning visitors into orders. We build stores with clear product pages, fast checkout and payments your customers trust, so buying takes as few steps as possible.",
        "We work with Shopify and custom builds, and we set everything up so you can manage products, orders and stock yourself without calling a developer for every change.",
      ],
      deliverables: [
        "Store design built around your products and brand",
        "Shopify or custom eCommerce setup",
        "Fast, simple checkout and online payments",
        "Product, stock and order management",
        "Shipping, taxes and multi-language or multi-currency setup",
        "Analytics and conversion tracking",
      ],
      faqs: [
        {
          q: "Shopify or a custom store?",
          a: "For most shops Shopify is the fastest and most reliable choice. A custom store makes sense when you have special requirements, like unusual pricing, bookings or deep integrations. We'll recommend one after hearing what you sell.",
        },
        {
          q: "Which payment methods can my store accept?",
          a: "Card payments, and depending on your country and platform, options like PayPal or cash on delivery. We check what's available for your business and set it up.",
        },
        {
          q: "Can you move my existing store?",
          a: "Yes. We can migrate your products, customers and orders to a new store and keep your existing links working so you don't lose search traffic.",
        },
      ],
    },
    automation: {
      slug: "ai-automation",
      name: "AI agents & automation",
      metaTitle: "AI Agents & Business Automation",
      metaDescription:
        "AI agents and workflow automation that remove repetitive work: automatic replies, reminders, reports and data entry, built in Skopje for businesses across Europe.",
      h1: "AI agents & business automation",
      intro: [
        "A lot of daily work is repetitive: answering the same questions, copying data between tools, sending reminders, building the same report every week. We automate that work with AI agents and workflows, so your team can spend time on what actually needs a person.",
        "We start by finding where your time goes, then build automations that fit your existing tools and are easy to check and control. No black boxes.",
      ],
      deliverables: [
        "Review of your processes to find what's worth automating",
        "AI assistants for customer questions and internal knowledge",
        "Automatic reminders, follow-ups and notifications",
        "Data moved and synced between your tools without copy-paste",
        "Automatic reports and summaries",
        "Monitoring, so you always see what the automation did",
      ],
      faqs: [
        {
          q: "Is AI automation only for big companies?",
          a: "No. Small businesses often gain the most, because a few automated tasks can save hours every week for a small team.",
        },
        {
          q: "Is our data safe?",
          a: "We only connect the data an automation needs, use trusted providers and agree with you up front what the AI can and can't access.",
        },
        {
          q: "What if the AI makes a mistake?",
          a: "We design automations with checks: important actions can require approval, and everything is logged so you can see and correct what happened.",
        },
      ],
    },
    crm: {
      slug: "crm-systems",
      name: "CRM & business systems",
      metaTitle: "Custom CRM & Business Systems",
      metaDescription:
        "Custom CRM and internal business systems that bring clients, bookings, tasks and data into one place, built in Skopje for businesses across the Balkans and Europe.",
      h1: "Custom CRM & business systems",
      intro: [
        "When clients live in spreadsheets, tasks in chats and numbers in someone's head, things slip. We build CRM and internal systems that bring your clients, bookings, tasks and data into one place your whole team can use.",
        "Instead of forcing your business into generic software, we build around the way you actually work, and connect it to the tools you already use.",
      ],
      deliverables: [
        "Client and contact database with full history",
        "Sales pipelines, bookings and task tracking",
        "Dashboards with the numbers that matter to you",
        "User roles and permissions for your team",
        "Integrations with email, forms, calendars and accounting",
        "Training and support for your team",
      ],
      faqs: [
        {
          q: "Why custom instead of an off-the-shelf CRM?",
          a: "Off-the-shelf tools work well for standard sales teams. When your process is specific, a custom system often costs less over time, because you don't pay for features you don't use or work around ones that don't fit.",
        },
        {
          q: "Can you move our existing data in?",
          a: "Yes. We import your existing spreadsheets, contacts and records, so the team starts with everything in place.",
        },
        {
          q: "Does it work on phones?",
          a: "Yes. Everything we build works in the browser on desktop and phone.",
        },
      ],
    },
    social: {
      slug: "social-media-management",
      name: "Social media management",
      metaTitle: "Social Media Management & Content",
      metaDescription:
        "Social media management for Instagram, Facebook and TikTok: content, reels, art direction and growth strategy, from a digital studio in Skopje.",
      h1: "Social media management",
      intro: [
        "Your social media is often where people decide whether to trust you. We plan, create and publish content that looks like your brand, not like everyone else's, on Instagram, Facebook and TikTok.",
        "From content calendars to reels and paid promotion, we keep your accounts active and consistent, and we look at the numbers to see what's working.",
      ],
      deliverables: [
        "Content strategy and monthly content calendar",
        "Posts, carousels, stories and reels",
        "Art direction and consistent brand visuals",
        "Captions in English, Macedonian or Albanian",
        "Paid promotion and ad campaigns",
        "Monthly overview of what's working",
      ],
      faqs: [
        {
          q: "Which platforms do you manage?",
          a: "Mainly Instagram, Facebook and TikTok. We pick the platforms where your customers actually are.",
        },
        {
          q: "Do you film and photograph content too?",
          a: "Yes, we can create content on location or work with the photos and videos you already have.",
        },
        {
          q: "Do I approve posts before they go out?",
          a: "Yes. You see and approve the content plan before anything is published.",
        },
      ],
    },
    branding: {
      slug: "brand-identity",
      name: "Brand design & identity",
      metaTitle: "Brand Design & Visual Identity",
      metaDescription:
        "Brand design and visual identity: logo, typography, colours, motion and brand guidelines, designed in Skopje for businesses across the Balkans and Europe.",
      h1: "Brand design & visual identity",
      intro: [
        "A strong brand makes a business easy to recognise and easy to remember. We design visual identities, from the logo to typography, colours and motion, that work everywhere: on your website, social media, packaging and signs.",
        "Whether you're starting a new business or refreshing one that has outgrown its look, we build a complete system with clear guidelines, so your brand looks consistent no matter who designs the next poster.",
      ],
      deliverables: [
        "Logo and logo variations",
        "Typography and colour system",
        "Brand graphics, patterns and motion",
        "Social media and print templates",
        "Brand guidelines document",
        "All files ready for web, print and video",
      ],
      faqs: [
        {
          q: "Can you redesign an existing logo?",
          a: "Yes. Sometimes a refresh that keeps what people already recognise works better than starting over. We'll recommend one or the other.",
        },
        {
          q: "What files will I get?",
          a: "All logo versions in vector and image formats, colour codes, fonts and the guidelines, ready for print, web and video.",
        },
        {
          q: "Can you design the website too?",
          a: "Yes. We often do the brand and the website together, so everything looks consistent from day one.",
        },
      ],
    },
  },
};

export default en;
