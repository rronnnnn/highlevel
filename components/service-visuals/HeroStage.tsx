import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { ServiceKey } from "@/lib/services";
import { kindLabel, type ShowcaseProject } from "@/lib/services/showcase";
import { ServiceIcon } from "./Icons";
import { MotionSurface } from "./MotionSurface";
import { ParticleNetwork } from "./ParticleNetwork";
import { BrowserBar, Screenshot } from "./Screenshot";
import { ViewSwitch } from "./ViewSwitch";
import { visualLabels } from "./visual-labels";
import styles from "./visuals.module.css";

const heroShots: Record<ServiceKey, [number, number]> = {
  websites: [0, 2],
  apps: [0, 1],
  ecommerce: [0, 1],
  automation: [0, 1],
  crm: [1, 2],
  social: [1, 2],
  branding: [1, 2],
};

const mainSizes = "(max-width: 599px) 77vw, (max-width: 900px) 65vw, (max-width: 1440px) 49vw, 720px";
const backSizes = "(max-width: 599px) 50vw, (max-width: 900px) 44vw, (max-width: 1440px) 32vw, 461px";
const phoneSizes = "(max-width: 599px) 34vw, (max-width: 900px) 27vw, (max-width: 1440px) 21vw, 302px";

function BrowserFrame({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div className={`${styles.browserFrame} ${className}`}>
      <BrowserBar />
      <div className={styles.browserScreen}>{children}</div>
    </div>
  );
}

export function HeroStage({
  locale,
  service,
  featured,
  companion,
}: {
  locale: Locale;
  service: ServiceKey;
  featured: ShowcaseProject;
  companion: ShowcaseProject;
}) {
  const [first, second] = heroShots[service];
  const showPhone = service === "apps" || service === "ecommerce" || service === "social";
  const showCompanion = service !== "ecommerce" && service !== "social";
  const isApp = service === "apps";
  const isSocial = service === "social";
  const backProject = showCompanion && !isApp ? companion : featured;
  const backIndex = service === "automation" || isApp ? 1 : 0;
  const mainProject = isApp ? companion : featured;

  return (
    <div
      className={styles.heroStage}
      data-scene={service}
      style={{ "--brand": featured.color, "--brand-ink": featured.ink } as CSSProperties}
    >
      <ViewSwitch groupLabel={featured.title} labels={visualLabels[locale].views[service]}>
        <div className={styles.stageArt}>
          <div className={styles.stageLight} aria-hidden="true" />
          <div className={styles.stageGrid} aria-hidden="true" />
          {service === "automation" ? <ParticleNetwork /> : <div className={styles.stageOrbits} aria-hidden="true"><i /><i /><i /></div>}
          <div className={styles.stageParticles} aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <MotionSurface hero>
            <div className={styles.assembly}>
              <BrowserFrame className={styles.backWindow}>
                <Screenshot project={backProject} locale={locale} index={backIndex} sizes={backSizes} eager />
              </BrowserFrame>
              <BrowserFrame className={styles.mainWindow}>
                <Screenshot project={mainProject} locale={locale} index={isApp ? 2 : first} sizes={mainSizes} primary={!isApp && !isSocial} />
                {!isApp && <Screenshot project={featured} locale={locale} index={second} sizes={mainSizes} eager className={styles.alternateShot} />}
              </BrowserFrame>
              {showPhone && (
                <div className={`${styles.phoneFrame} ${styles.heroPhone}`}>
                  <div className={styles.phoneScreen}>
                    <div className={styles.phoneContent}>
                      <Screenshot project={featured} locale={locale} phone sizes={phoneSizes} primary={isApp || isSocial} eager />
                    </div>
                    {isApp && (
                      <div className={`${styles.phoneHome} ${styles.alternateShot}`} aria-hidden="true">
                        <span className={styles.appIcon}>
                          {/* the real PWA icon from the Studio Melisa repo */}
                          <Image src="/services/melisa-app-icon.png" alt="" width={192} height={192} />
                        </span>
                        <span>{featured.title}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {service === "websites" && <span className={styles.frameReticle} aria-hidden="true" />}
              {service === "ecommerce" && <div className={styles.shoppingSeal} aria-hidden="true"><ServiceIcon name="bag" /></div>}
              {service === "crm" && (
                <div className={styles.floatingChart} aria-hidden="true">
                  <i /><i /><i /><i /><i /><i /><i />
                </div>
              )}
              {service === "automation" && (
                <div className={styles.aiCard}>
                  <span className={styles.aiBadge}>
                    <i aria-hidden="true" />
                    {visualLabels[locale].aiAgent.badge}
                  </span>
                  <p className={styles.aiLine}>{visualLabels[locale].aiAgent.line}</p>
                  <ul className={styles.aiChips}>
                    {visualLabels[locale].aiAgent.chips.map((chip) => (
                      <li key={chip}>{chip}</li>
                    ))}
                  </ul>
                </div>
              )}
              {service === "branding" && (
                <>
                  <span className={`display-heavy ${styles.brandType}`} aria-hidden="true">{featured.title}</span>
                  <div className={styles.swatches} aria-hidden="true">
                    <i /><i /><i />
                  </div>
                </>
              )}
            </div>
          </MotionSurface>
        </div>
      </ViewSwitch>
      <div className={styles.stageLegend}>
        {(showCompanion ? [featured, companion] : [featured]).map((project) => (
          <a href={project.url} target="_blank" rel="noopener noreferrer" key={project.id}>
            <span className={styles.legendDot} style={{ backgroundColor: project.color }} aria-hidden="true" />
            <span className={styles.legendProject}>
              <span>{project.title}</span>
              <small>{kindLabel[locale][project.kind]}</small>
            </span>
            <ServiceIcon name="external" />
          </a>
        ))}
      </div>
    </div>
  );
}
