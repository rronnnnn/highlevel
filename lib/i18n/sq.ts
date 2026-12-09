import type { Dict } from "./types";

const sq: Dict = {
  locale: "sq",
  seo: {
    title: "High Level — Krijim faqesh interneti dhe aplikacionesh në Shkup",
    ogTitle: "High Level — Kështu duket dixhitalja.",
    description:
      "High Level është studio dixhitale nga Shkupi. Krijojmë faqe interneti, aplikacione web dhe mobile, dyqane online, automatizim me AI dhe identitet brendi për klientë në Maqedoni, Ballkan dhe Evropë.",
    ogLocale: "sq_MK",
  },
  hero: {
    headline: "Kështu duket dixhitalja.",
    subline:
      "Studio dixhitale me shërbim të plotë që krijon punë që njerëzit vërtet i mbajnë mend.",
    intro:
      "Ndërtojmë faqe interneti, aplikacione dhe sisteme inteligjente për brende që refuzojnë të humbasin në turmë.",
    scrollCue: "↓ lëviz poshtë",
  },
  stats: [
    { value: 40, suffix: "+", label: "Projekte të përfunduara" },
    { value: 97, suffix: "%", label: "Klientë të kënaqur" },
    { value: 24, suffix: "/7", label: "Mbështetje" },
    { value: 7, suffix: "", label: "Disiplina" },
  ],
  servicesHeading: "Shërbimet tona:",
  services: [
    {
      number: "01",
      title: "Dizajn dhe zhvillim faqesh interneti",
      short: "Faqe interneti",
      description:
        "Faqe marketingu të ndërtuara për shpejtësi, animacion dhe konvertim — të dizajnuara deri në piksel, të bëra për të zgjatur.",
      tags: ["Dizajn", "Front-end", "CMS"],
    },
    {
      number: "02",
      title: "Aplikacione web dhe mobile",
      short: "Softuer",
      description:
        "Aplikacione web dhe mobile me arkitekturë të qëndrueshme, ndërfaqe të pastra dhe themele që rriten bashkë me ju.",
      tags: ["Produkt", "React", "API"],
    },
    {
      number: "03",
      title: "Menaxhim i rrjeteve sociale",
      short: "Rrjete sociale",
      description:
        "Përmbajtje e vazhdueshme, drejtim artistik dhe strategji rritjeje që e mbajnë brendin tuaj të dukshëm në çdo rrjet.",
      tags: ["Përmbajtje", "Strategji", "Rritje"],
    },
    {
      number: "04",
      title: "Dyqane online (eCommerce)",
      short: "eCommerce",
      description:
        "Dyqane që shesin — pagesa të shpejta dhe pa pengesa, në platforma që rriten bashkë me ofertën tuaj.",
      tags: ["Shopify", "Pagesa", "CRO"],
    },
    {
      number: "05",
      title: "Agjentë AI dhe automatizim",
      short: "Automatizim",
      description:
        "Agjentë inteligjentë dhe procese të automatizuara që heqin punën e përsëritur dhe e vënë biznesin tuaj në autopilot.",
      tags: ["LLM", "Procese", "Operacione"],
    },
    {
      number: "06",
      title: "CRM dhe sisteme biznesi",
      short: "Sisteme",
      description:
        "CRM dhe sisteme të brendshme me porosi që lidhin mjetet, të dhënat dhe ekipet tuaja në një vend të vetëm.",
      tags: ["CRM", "Integrime", "Të dhëna"],
    },
    {
      number: "07",
      title: "Dizajn brendi dhe identitet vizual",
      short: "Branding",
      description:
        "Identitete vizuale të dallueshme — logo, tipografi, animacion dhe udhëzime — që e bëjnë brendin të pamundur për t'u injoruar.",
      tags: ["Identitet", "Sisteme", "Udhëzime"],
    },
  ],
  approachHeading: "Ofrojmë zgjidhje, jo vetëm detyra të kryera.",
  approach: [
    {
      number: "01",
      title: "Strategjia e para",
      description:
        "Çdo bashkëpunim nis me qëllimin e biznesit, jo me mjetin e dizajnit. E kuptojmë problemin para se të prekim një piksel.",
    },
    {
      number: "02",
      title: "Dizajn deri në piksel",
      description:
        "Kujdes obsesiv për tipografinë, hapësirën dhe lëvizjen. Detajet janë dallimi mes së harrueshmes dhe së paharrueshmes.",
    },
    {
      number: "03",
      title: "Ndërtuar për t'u rritur",
      description:
        "Kod dhe arkitekturë e pastër që përballon rritjen e trafikut, ekipit dhe ambicieve tuaja.",
    },
    {
      number: "04",
      title: "Gati për AI",
      description:
        "Ndërtojmë me inteligjencë të integruar: automatizim, agjentë dhe rrjedha të dhënash që ju mbajnë një hap përpara.",
    },
    {
      number: "05",
      title: "Partneritet edhe pas lansimit",
      description:
        "Lansimi është fillimi, jo fundi. Mbetemi partner afatgjatë për të përmirësuar, matur dhe rritur.",
    },
  ],
  work: {
    heading: "Shikoni punën tonë.",
    cta: "Hap portfolion",
    href: "https://work.highlevel.mk",
  },
  contact: {
    heading: "Le të ndërtojmë diçka që ja vlen të tregohet.",
    successMessage: "Mesazhi u pranua. Do t'ju përgjigjemi brenda 24 orëve.",
    labels: { name: "Emri", email: "Email", message: "Mesazhi" },
    errors: {
      nameRequired: "Shkruani emrin.",
      emailRequired: "Shkruani email-in.",
      emailInvalid: "Shkruani një email të vlefshëm.",
      messageRequired: "Shkruani mesazhin.",
    },
    sendError:
      "Diçka shkoi keq gjatë dërgimit. Provoni përsëri ose na shkruani direkt në mkhighlevel@gmail.com.",
    sending: "Duke dërguar…",
    send: "Dërgo mesazhin",
  },
  footer: {
    logo: "High Level",
    blurb:
      "Studio dixhitale me shërbim të plotë në Shkup, Maqedoni e Veriut. Krijojmë punë që njerëzit vërtet i mbajnë mend.",
    navigateLabel: "Navigimi",
    contactLabel: "Kontakt",
    languageLabel: "Gjuha",
    closeLabel: "Mbyll",
    links: [
      { label: "Puna", href: "#work" },
      { label: "Qasja", href: "#approach" },
      { label: "Nis një projekt", href: "#contact" },
      { label: "Blog", href: "/sq/blog" },
      { label: "Instagram", href: "https://instagram.com/highlevel.mk" },
      { label: "X", href: "https://x.com/highlevelmk" },
    ],
    contactLines: [
      "mkhighlevel@gmail.com",
      "+389 77 703 222",
      "@highlevel.mk",
      "Shkup, Maqedoni e Veriut",
    ],
    copyright: "© 2026 High Level",
    legalLinks: [
      { label: "Privatësia", key: "privacy" },
      { label: "Kushtet", key: "terms" },
      { label: "Cookies", key: "cookies" },
    ],
  },
  legalPolicies: {
    privacy: {
      title: "Politika e privatësisë",
      paragraphs: [
        "E respektojmë privatësinë tuaj. Kjo faqe mbledh vetëm informacionin që ju zgjidhni të ndani me ne.",
        "Kur dërgoni formularin e kontaktit, marrim adresën tuaj të email-it që t'ju përgjigjemi. Nuk i shesim dhe nuk i ndajmë të dhënat tuaja me palë të treta.",
        "Mund të përdorim analitikë që respekton privatësinë për të kuptuar si përdoret faqja. Nuk ruhet asnjë informacion që ju identifikon personalisht.",
        "Në çdo kohë mund të kërkoni qasje, korrigjim ose fshirje të të dhënave tuaja në mkhighlevel@gmail.com.",
      ],
    },
    terms: {
      title: "Kushtet e përdorimit",
      paragraphs: [
        "Duke përdorur këtë faqe, pajtoheni me kushtet e mëposhtme.",
        "E gjithë përmbajtja, dizajni dhe kodi në këtë faqe janë pronë e High Level, përveç nëse thuhet ndryshe. Nuk lejohet riprodhimi pa leje me shkrim.",
        "Puna për projekte rregullohet me marrëveshje të veçantë të nënshkruar. Asgjë në këtë faqe nuk përbën ofertë detyruese shërbimesh.",
        "Faqja ofrohet \"siç është\". Nuk mbajmë përgjegjësi për dëme që mund të rrjedhin nga përdorimi i saj.",
      ],
    },
    cookies: {
      title: "Politika e cookies",
      paragraphs: [
        "Përdorim një numër minimal cookies për ta mbajtur faqen funksionale dhe për të kuptuar përdorimin e përgjithshëm.",
        "Të nevojshme që faqja të funksionojë si duhet. Këto nuk mund të çaktivizohen.",
        "Na ndihmojnë të matim performancën në mënyrë anonime. Mund t'i bllokoni në cilësimet e shfletuesit në çdo kohë.",
      ],
    },
  },
};

export default sq;
