import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { ShowcaseProject } from "@/lib/services/showcase";
import styles from "./visuals.module.css";

type ScreenshotProps = {
  project: ShowcaseProject;
  locale: Locale;
  index?: number;
  phone?: boolean;
  sizes: string;
  primary?: boolean;
  /** above the fold but not the main image: load now, without high priority */
  eager?: boolean;
  className?: string;
};

export function Screenshot({ project, locale, index = 0, phone = false, sizes, primary, eager, className }: ScreenshotProps) {
  return (
    <Image
      className={className}
      src={phone ? project.phone : project.shots[index]}
      alt={`${project.title} — ${project.description[locale]}`}
      width={phone ? 520 : 1280}
      height={phone ? 1125 : 800}
      sizes={sizes}
      loading={primary || eager ? "eager" : "lazy"}
      fetchPriority={primary ? "high" : undefined}
    />
  );
}

export function BrowserBar() {
  return (
    <span className={styles.browserBar} aria-hidden="true">
      <i /><i /><i /><b />
    </span>
  );
}
