import type { Locale } from "@/lib/i18n";
import { serviceKeys, servicePath, type ServiceKey, type ServicesCopy } from "@/lib/services";
import { deliverableGlyphs, ServiceIcon, serviceGlyphs, type Glyph } from "./Icons";
import styles from "./visuals.module.css";

const processGlyphs: Glyph[] = ["message", "note", "code", "launch"];

export function Deliverables({
  title,
  items,
  service,
}: {
  title: string;
  items: string[];
  service: ServiceKey;
}) {
  return (
    <section className={styles.section} aria-labelledby="service-deliverables">
      <div className={styles.sectionInner}>
        <h2 className="display-heavy text-gradient" id="service-deliverables">{title}</h2>
        <ul className={styles.deliverables}>
          {items.map((item, index) => (
            <li key={item}>
              <div className={styles.tileArt} aria-hidden="true">
                <span className={styles.tileRing} />
                <ServiceIcon name={deliverableGlyphs[service][index]} />
              </div>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process({ title, steps }: { title: string; steps: ServicesCopy["process"] }) {
  return (
    <section className={styles.section} aria-labelledby="service-process">
      <div className={styles.sectionInner}>
        <h2 className="display-heavy text-gradient" id="service-process">{title}</h2>
        <ol className={styles.process}>
          {steps.map((step, index) => (
            <li key={step.title}>
              <details className={styles.step}>
                <summary>
                  <span className={styles.stepNode}><ServiceIcon name={processGlyphs[index]} /></span>
                  <span className={styles.stepTitle}>
                    <span>{step.title}</span>
                    <ServiceIcon name="plus" />
                  </span>
                </summary>
                <p>{step.text}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function OtherServices({
  locale,
  current,
  copy,
}: {
  locale: Locale;
  current: ServiceKey;
  copy: ServicesCopy;
}) {
  return (
    <section className={styles.section} aria-labelledby="service-others">
      <div className={styles.sectionInner}>
        <h2 className="display-heavy text-gradient" id="service-others">{copy.labels.otherServices}</h2>
        <ul className={styles.otherServices}>
          {serviceKeys.filter((key) => key !== current).map((key) => (
            <li key={key}>
              <a href={servicePath(locale, key)}>
                <span className={styles.serviceTileIcon}><ServiceIcon name={serviceGlyphs[key]} /></span>
                <span>{copy.pages[key].name}</span>
                <ServiceIcon name="arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
