import type { Locale } from "@/lib/i18n";
import type { ServiceKey } from "@/lib/services";

type VisualLabels = {
  views: Record<ServiceKey, [string, string]>;
  screenshots: [string, string];
  phone: string;
  aiAgent: { badge: string; line: string; chips: string[] };
};

export const visualLabels: Record<Locale, VisualLabels> = {
  en: {
    views: {
      websites: ["Exterior", "Interior"],
      apps: ["Booking app", "Home screen"],
      ecommerce: ["Storefront", "Product page"],
      automation: ["Services", "Booking form"],
      crm: ["Overview", "Operations"],
      social: ["Campaign", "Collection"],
      branding: ["Cherry Blossom", "Plum & Lychee"],
    },
    screenshots: ["First screenshot", "Second screenshot"],
    phone: "Mobile screenshot",
    aiAgent: {
      badge: "AI agent · active",
      line: "We use high-powered AI tools to optimise your business.",
      chips: ["Smart replies 24/7", "Automated workflows", "Reports on autopilot", "Hours saved every week"],
    },
  },
  mk: {
    views: {
      websites: ["Екстериер", "Ентериер"],
      apps: ["Апликација", "Почетен екран"],
      ecommerce: ["Продавница", "Страница за производ"],
      automation: ["Услуги", "Формулар за резервација"],
      crm: ["Преглед", "Операции"],
      social: ["Кампања", "Колекција"],
      branding: ["Cherry Blossom", "Plum & Lychee"],
    },
    screenshots: ["Прва слика од екранот", "Втора слика од екранот"],
    phone: "Слика од мобилен екран",
    aiAgent: {
      badge: "AI агент · активен",
      line: "Користиме моќни AI алатки за да го оптимизираме вашиот бизнис.",
      chips: ["Паметни одговори 24/7", "Автоматизирани процеси", "Извештаи на автопилот", "Заштедени часови секоја недела"],
    },
  },
  sq: {
    views: {
      websites: ["Pamja e jashtme", "Pamja e brendshme"],
      apps: ["Aplikacioni", "Ekrani kryesor"],
      ecommerce: ["Dyqani", "Faqja e produktit"],
      automation: ["Shërbimet", "Formulari i rezervimit"],
      crm: ["Përmbledhje", "Operacionet"],
      social: ["Fushata", "Koleksioni"],
      branding: ["Cherry Blossom", "Plum & Lychee"],
    },
    screenshots: ["Pamja e parë e ekranit", "Pamja e dytë e ekranit"],
    phone: "Pamja e ekranit të telefonit",
    aiAgent: {
      badge: "Agjent AI · aktiv",
      line: "Përdorim mjete të fuqishme AI për ta optimizuar biznesin tuaj.",
      chips: ["Përgjigje të mençura 24/7", "Procese të automatizuara", "Raporte në autopilot", "Orë të kursyera çdo javë"],
    },
  },
};
