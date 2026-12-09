import type { CSSProperties } from "react";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { dictionaries, localePath, type Locale } from "@/lib/i18n";
import { servicesCopy, type ServiceKey } from "@/lib/services";
import { projects, showcase } from "@/lib/services/showcase";
import { buildServiceJsonLd } from "@/lib/seo";
import { HeroStage } from "./service-visuals/HeroStage";
import { ServiceIcon } from "./service-visuals/Icons";
import { ProjectShowcase } from "./service-visuals/ProjectShowcase";
import { Deliverables, OtherServices, Process } from "./service-visuals/ServiceSections";
import styles from "./service-visuals/visuals.module.css";

export default function ServicePage({ locale, serviceKey }: { locale: Locale; serviceKey: ServiceKey }) {
  const copy = servicesCopy[locale];
  const page = copy.pages[serviceKey];
  const { labels } = copy;
  const home = localePath[locale];
  const serviceProjects = showcase[serviceKey].map((id) => projects[id]);
  const [featured, companion] = serviceProjects;

  return (
    <main className={styles.page} style={{ "--service-accent": featured.color } as CSSProperties}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildServiceJsonLd(locale, serviceKey)).replace(/</g, "\\u003c"),
        }}
      />

      <header className={styles.header}>
        <a href={home} className="display-heavy">High Level</a>
        <a href="#contact" className={styles.pillLink}>
          {labels.startProject} <ServiceIcon name="external" />
        </a>
      </header>

      <section className={styles.hero} aria-labelledby="service-title">
        <div className={styles.heroIntro}>
          <p className={`meta-label ${styles.eyebrow}`}>{labels.eyebrow}</p>
          <h1 id="service-title" className="display-heavy text-float">
            <span className="text-gradient">{page.h1}</span>
          </h1>
          <p className={styles.introText}>{page.intro[0]}</p>
        </div>
        <HeroStage locale={locale} service={serviceKey} featured={featured} companion={companion} />
      </section>

      <ProjectShowcase
        locale={locale}
        projects={serviceProjects}
        title={labels.portfolioHeading}
        portfolioUrl={dictionaries[locale].work.href}
        portfolioLabel={labels.portfolioCta}
      />
      <Deliverables title={labels.deliverables} items={page.deliverables} service={serviceKey} />
      <Process title={labels.process} steps={copy.process} />

      <section className={styles.section} aria-labelledby="service-faq">
        <div className={`${styles.sectionInner} ${styles.faq}`}>
          <h2 className="display-heavy text-gradient" id="service-faq">{labels.faq}</h2>
          <div className={styles.faqList}>
            {page.faqs.map((item) => (
              <details key={item.q}>
                <summary><span>{item.q}</span><ServiceIcon name="plus" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OtherServices locale={locale} current={serviceKey} copy={copy} />
      <ContactSection />
      <Footer />
    </main>
  );
}
