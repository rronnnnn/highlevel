import type { Dict, Locale } from "./types";
import en from "./en";
import mk from "./mk";
import sq from "./sq";

export * from "./types";

export const dictionaries: Record<Locale, Dict> = { en, mk, sq };

export const SITE_URL = "https://highlevel.mk";

/** Path of the home page for each language. English lives at the root. */
export const localePath: Record<Locale, string> = { en: "/", mk: "/mk", sq: "/sq" };
