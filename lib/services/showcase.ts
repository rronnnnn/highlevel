import type { Locale } from "@/lib/i18n/types";
import type { ServiceKey } from "./types";

/**
 * Real projects from the portfolio (work.highlevel.mk), with their screenshots
 * in /public/services/shots. Desktop shots are 1280x800 (`<id>-1.webp`, `-2`, ...),
 * the phone shot is 520x1125 (`<id>-m.webp`).
 * `kind` must always be shown honestly: concepts are labelled as concepts.
 */
export type ProjectKind = "client" | "product" | "concept";

export type ShowcaseProject = {
  id: string;
  title: string;
  url: string;
  kind: ProjectKind;
  /** desktop screenshots, 1280x800 */
  shots: string[];
  /** phone screenshot, 520x1125 */
  phone: string;
  /** brand colour + ink colour from the portfolio, for tinted backgrounds */
  color: string;
  ink: string;
  description: Record<Locale, string>;
};

const shot = (id: string, n: number) =>
  Array.from({ length: n }, (_, i) => `/services/shots/${id}-${i + 1}.webp`);
const phone = (id: string) => `/services/shots/${id}-m.webp`;

export const projects: Record<string, ShowcaseProject> = {
  melisa: {
    id: "melisa", title: "Studio Melisa", url: "https://studiomelisa.com", kind: "client",
    shots: shot("melisa", 2), phone: phone("melisa"), color: "#d9b8a0", ink: "#2e1d16",
    description: {
      en: "Online booking app (PWA) for a nail and beauty studio, in three languages.",
      mk: "Апликација за онлајн резервации (PWA) за студио за нокти и убавина, на три јазици.",
      sq: "Aplikacion rezervimesh online (PWA) për një studio thonjsh dhe bukurie, në tri gjuhë.",
    },
  },
  inntrack: {
    id: "inntrack", title: "InnTrack", url: "https://inntrackpage.vercel.app", kind: "product",
    shots: shot("inntrack", 4), phone: phone("inntrack"), color: "#182b54", ink: "#e3f1ff",
    description: {
      en: "Reservations and housekeeping software for motels and small hotels.",
      mk: "Софтвер за резервации и чистење соби за мотели и мали хотели.",
      sq: "Softuer për rezervime dhe pastrim dhomash për motele dhe hotele të vogla.",
    },
  },
  popoff: {
    id: "popoff", title: "Pop Off", url: "https://popoff.mk", kind: "client",
    shots: shot("popoff", 3), phone: phone("popoff"), color: "#e39ab1", ink: "#371824",
    description: {
      en: "An online shop for lip gloss and gifts.",
      mk: "Онлајн продавница за сјај за усни и подароци.",
      sq: "Dyqan online për lip gloss dhe dhurata.",
    },
  },
  trace: {
    id: "trace", title: "Trace", url: "https://trace-app-demo.vercel.app", kind: "product",
    shots: shot("trace", 3), phone: phone("trace"), color: "#a7ad94", ink: "#202419",
    description: {
      en: "A workout tracker that turns training into a mountain landscape.",
      mk: "Апликација за тренинзи што тренингот го претвора во планински пејзаж.",
      sq: "Aplikacion stërvitjeje që e kthen stërvitjen në peizazh malor.",
    },
  },
  petal: {
    id: "petal", title: "Petal Pop", url: "https://petal-pop-soda.vercel.app", kind: "concept",
    shots: shot("petal", 4), phone: phone("petal"), color: "#933854", ink: "#ffedea",
    description: {
      en: "A sparkling water brand whose can spins as you scroll.",
      mk: "Бренд газирана вода чија лименка се врти додека скролате.",
      sq: "Markë uji të gazuar, kanaçja e së cilës rrotullohet ndërsa lëvizni poshtë.",
    },
  },
  yourbrand: {
    id: "yourbrand", title: "Your Brand", url: "https://your-brand-moto.vercel.app", kind: "concept",
    shots: shot("yourbrand", 4), phone: phone("yourbrand"), color: "#642b29", ink: "#fff0e7",
    description: {
      en: "A motorcycle showroom built like a film.",
      mk: "Салон за мотори изработен како филм.",
      sq: "Sallon motoçikletash i ndërtuar si film.",
    },
  },
  vents: {
    id: "vents", title: "Vents", url: "https://vents-hotel.vercel.app", kind: "concept",
    shots: shot("vents", 3), phone: phone("vents"), color: "#646f52", ink: "#fff8e7",
    description: {
      en: "A cliffside hotel you walk through by scrolling.",
      mk: "Хотел на карпа низ кој шетате со скролање.",
      sq: "Hotel mbi shkëmb nëpër të cilin ecni duke lëvizur poshtë.",
    },
  },
  dashboard: {
    id: "dashboard", title: "Dashboard", url: "https://highlevel-dashboard-demo.vercel.app", kind: "product",
    shots: shot("dashboard", 4), phone: phone("dashboard"), color: "#2b2928", ink: "#fae4ba",
    description: {
      en: "Our studio's project dashboard, orbiting a black hole.",
      mk: "Контролната табла на нашето студио, во орбита околу црна дупка.",
      sq: "Paneli i projekteve të studios sonë, në orbitë rreth një vrime të zezë.",
    },
  },
  halde: {
    id: "halde", title: "Halde", url: "https://halde-pocket.vercel.app", kind: "concept",
    shots: shot("halde", 1), phone: phone("halde"), color: "#805941", ink: "#f8ede0",
    description: {
      en: "Product site for a pocket espresso maker.",
      mk: "Страница за џебен апарат за еспресо.",
      sq: "Faqe produkti për një aparat xhepi espresso.",
    },
  },
  vault: {
    id: "vault", title: "Vault", url: "https://vault-globe.vercel.app", kind: "concept",
    shots: shot("vault", 2), phone: phone("vault"), color: "#9b462f", ink: "#fff3ec",
    description: {
      en: "A security company on a moving 3D globe.",
      mk: "Безбедносна компанија на подвижен 3D глобус.",
      sq: "Kompani sigurie mbi një glob 3D në lëvizje.",
    },
  },
  arca: {
    id: "arca", title: "Arca", url: "https://arca-planner.vercel.app", kind: "concept",
    shots: shot("arca", 3), phone: phone("arca"), color: "#413881", ink: "#f3eaff",
    description: {
      en: "A planner that shows the whole week in one view.",
      mk: "Планер што ја прикажува целата недела на еден поглед.",
      sq: "Planifikues që e tregon gjithë javën me një shikim.",
    },
  },
  tallyline: {
    id: "tallyline", title: "Tallyline", url: "https://tallyline-concept.vercel.app", kind: "concept",
    shots: shot("tallyline", 3), phone: phone("tallyline"), color: "#34392c", ink: "#f4f2de",
    description: {
      en: "Live sales numbers for online shops.",
      mk: "Продажни бројки во живо за онлајн продавници.",
      sq: "Shifra shitjesh live për dyqane online.",
    },
  },
  motion: {
    id: "motion", title: "Motion", url: "https://motionfitness.vercel.app", kind: "concept",
    shots: shot("motion", 2), phone: phone("motion"), color: "#252526", ink: "#f6f5f2",
    description: {
      en: "Website for a strength gym with no shortcuts.",
      mk: "Веб-страница за теретана без кратенки.",
      sq: "Faqe interneti për një palestër force pa shkurtesa.",
    },
  },
  vellum: {
    id: "vellum", title: "Vellum", url: "https://vellum-concept.vercel.app", kind: "concept",
    shots: shot("vellum", 3), phone: phone("vellum"), color: "#1d3b33", ink: "#d9fece",
    description: {
      en: "A secure client portal for translation agencies.",
      mk: "Безбеден портал за клиенти за агенции за превод.",
      sq: "Portal i sigurt klientësh për agjenci përkthimi.",
    },
  },
};

/** Which projects to show on each service page, most relevant first. */
export const showcase: Record<ServiceKey, string[]> = {
  websites: ["vents", "yourbrand", "petal", "motion", "halde"],
  apps: ["melisa", "inntrack", "trace", "arca"],
  ecommerce: ["popoff", "petal", "halde", "tallyline"],
  automation: ["melisa", "inntrack", "dashboard", "tallyline"],
  crm: ["inntrack", "vellum", "dashboard", "tallyline"],
  social: ["popoff", "melisa", "petal", "motion"],
  branding: ["petal", "halde", "yourbrand", "popoff", "vault"],
};

export const kindLabel: Record<Locale, Record<ProjectKind, string>> = {
  en: { client: "Client project", product: "Our product", concept: "Concept" },
  mk: { client: "Клиентски проект", product: "Наш производ", concept: "Концепт" },
  sq: { client: "Projekt klienti", product: "Produkt yni", concept: "Koncept" },
};
