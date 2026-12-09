import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { kindLabel, type ShowcaseProject } from "@/lib/services/showcase";
import { ServiceIcon } from "./Icons";
import { MotionSurface } from "./MotionSurface";
import { BrowserBar, Screenshot } from "./Screenshot";
import { ViewSwitch } from "./ViewSwitch";
import { visualLabels } from "./visual-labels";
import styles from "./visuals.module.css";

function ProjectCard({ project, locale, featured }: { project: ShowcaseProject; locale: Locale; featured: boolean }) {
  const hasSecondDesktop = project.shots.length > 1;
  const desktopSizes = featured
    ? "(max-width: 599px) 76vw, (max-width: 1280px) 65vw, 850px"
    : "(max-width: 599px) 76vw, (max-width: 900px) 35vw, 440px";
  const phoneSizes = featured ? "(max-width: 599px) 24vw, 190px" : "(max-width: 599px) 24vw, 120px";
  const { screenshots, phone } = visualLabels[locale];

  return (
    <article
      className={`${styles.projectCard} ${featured ? styles.featuredCard : ""}`}
      style={{ "--brand": project.color, "--brand-ink": project.ink } as CSSProperties}
    >
      <ViewSwitch
        compact
        groupLabel={project.title}
        labels={[screenshots[0], hasSecondDesktop ? screenshots[1] : phone]}
      >
        <div className={styles.cardMedia} data-phone-preview={!hasSecondDesktop || undefined}>
          <MotionSurface>
            <div className={`${styles.browserFrame} ${styles.cardBrowser}`}>
              <BrowserBar />
              <div className={styles.browserScreen}>
                <Screenshot project={project} locale={locale} sizes={desktopSizes} />
                {hasSecondDesktop && (
                  <Screenshot project={project} locale={locale} index={1} sizes={desktopSizes} className={styles.alternateShot} />
                )}
              </div>
            </div>
            <div className={`${styles.phoneFrame} ${styles.cardPhone}`}>
              <div className={styles.phoneScreen}>
                <Screenshot project={project} locale={locale} phone sizes={phoneSizes} />
              </div>
            </div>
          </MotionSurface>
        </div>
      </ViewSwitch>
      <div className={styles.cardCopy}>
        <div>
          <span className={styles.projectKind}>{kindLabel[locale][project.kind]}</span>
          <h3 className="display-heavy">{project.title}</h3>
          <p>{project.description[locale]}</p>
        </div>
        <a className={styles.roundLink} aria-label={project.title} href={project.url} target="_blank" rel="noopener noreferrer">
          <ServiceIcon name="external" />
        </a>
      </div>
    </article>
  );
}

export function ProjectShowcase({
  locale,
  projects,
  title,
  portfolioUrl,
  portfolioLabel,
}: {
  locale: Locale;
  projects: ShowcaseProject[];
  title: string;
  portfolioUrl: string;
  portfolioLabel: string;
}) {
  return (
    <section className={styles.section} aria-labelledby="service-work">
      <div className={styles.sectionInner}>
        <div className={styles.sectionHeadingRow}>
          <h2 className="display-heavy text-gradient" id="service-work">{title}</h2>
          <a className={styles.pillLink} href={portfolioUrl} target="_blank" rel="noopener noreferrer">
            {portfolioLabel} <ServiceIcon name="external" />
          </a>
        </div>
        <div className={styles.projectGrid}>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} locale={locale} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
