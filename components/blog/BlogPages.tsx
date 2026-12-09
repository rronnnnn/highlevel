import Image from "next/image";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { localePath, type Locale } from "@/lib/i18n";
import { servicePath, servicesCopy } from "@/lib/services";
import {
  articleKeys,
  articleMeta,
  articlePath,
  blogCopy,
  blogIndexPath,
  buildArticleJsonLd,
  type ArticleKey,
  type Block,
} from "@/lib/blog";
import { ServiceIcon } from "@/components/service-visuals/Icons";
import shared from "@/components/service-visuals/visuals.module.css";
import styles from "./blog.module.css";

const dateLocale: Record<Locale, string> = { en: "en-GB", mk: "mk-MK", sq: "sq-AL" };
const formatDate = (locale: Locale, iso: string) =>
  new Intl.DateTimeFormat(dateLocale[locale], { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));

function Header({ locale }: { locale: Locale }) {
  return (
    <header className={shared.header}>
      <a href={localePath[locale]} className="display-heavy">High Level</a>
      <a href="#contact" className={shared.pillLink}>
        {blogCopy[locale].ctaButton} <ServiceIcon name="external" />
      </a>
    </header>
  );
}

/** Screenshot inside a browser frame; tilts slightly on hover (CSS only). */
function Shot({ src, alt, priority = false, sizes }: { src: string; alt: string; priority?: boolean; sizes: string }) {
  return (
    <div className={styles.frame}>
      <div className={styles.frameBar} aria-hidden="true"><i /><i /><i /></div>
      <Image src={src} alt={alt} width={1280} height={800} sizes={sizes} priority={priority} className={styles.frameImg} />
    </div>
  );
}

function Meta({ locale, k }: { locale: Locale; k: ArticleKey }) {
  const m = articleMeta[k];
  return (
    <p className={styles.meta}>
      <time dateTime={m.published}>{formatDate(locale, m.published)}</time>
      <span aria-hidden="true">·</span>
      <span>{m.minutes} {blogCopy[locale].minRead}</span>
    </p>
  );
}

export function BlogIndex({ locale }: { locale: Locale }) {
  const copy = blogCopy[locale];
  const [lead, ...rest] = articleKeys;
  return (
    <main className={`${shared.page} ${styles.page}`}>
      <Header locale={locale} />

      <section className={styles.indexHero}>
        <p className={`meta-label ${styles.eyebrow}`}>{copy.indexTitle}</p>
        <h1 className="display-heavy text-float">
          <span className="text-gradient">{copy.heading}</span>
        </h1>
        <p className={styles.lede}>{copy.intro}</p>
      </section>

      <section className={styles.grid} aria-label={copy.indexTitle}>
        {[lead, ...rest].map((k, i) => {
          const a = copy.articles[k];
          return (
            <a key={k} href={articlePath(locale, k)} className={`${styles.card} ${i === 0 ? styles.cardLead : ""}`}>
              <Shot
                src={articleMeta[k].cover}
                alt=""
                priority={i === 0}
                sizes={i === 0 ? "(max-width: 900px) 92vw, 60vw" : "(max-width: 900px) 92vw, 30vw"}
              />
              <div className={styles.cardBody}>
                <Meta locale={locale} k={k} />
                <h2 className="display-heavy">{a.title}</h2>
                <p>{a.description}</p>
                <span className={styles.more}>{copy.readArticle} <ServiceIcon name="arrow" /></span>
              </div>
            </a>
          );
        })}
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}

function renderBlock(b: Block, i: number) {
  if ("h2" in b) return <h2 key={i} className="display-heavy">{b.h2}</h2>;
  if ("p" in b) return <p key={i}>{b.p}</p>;
  if ("list" in b) return <ul key={i}>{b.list.map((li) => <li key={li}>{li}</li>)}</ul>;
  if ("callout" in b) return <p key={i} className={styles.callout}>{b.callout}</p>;
  return (
    <figure key={i} className={styles.figure}>
      <Shot src={b.figure.src} alt={b.figure.caption} sizes="(max-width: 900px) 92vw, 860px" />
      <figcaption>{b.figure.caption}</figcaption>
    </figure>
  );
}

export function BlogArticle({ locale, k }: { locale: Locale; k: ArticleKey }) {
  const copy = blogCopy[locale];
  const a = copy.articles[k];
  const meta = articleMeta[k];
  const service = servicesCopy[locale].pages[meta.service];
  const others = articleKeys.filter((x) => x !== k);

  return (
    <main className={`${shared.page} ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildArticleJsonLd(locale, k)).replace(/</g, "\\u003c") }}
      />
      <Header locale={locale} />

      <article>
        <header className={styles.articleHero}>
          <div>
            <a href={blogIndexPath(locale)} className={styles.back}>← {copy.allArticles}</a>
            <h1 className="display-heavy text-float">
              <span className="text-gradient">{a.title}</span>
            </h1>
            <p className={styles.lede}>{a.description}</p>
            <Meta locale={locale} k={k} />
          </div>
          <div className={styles.heroShot}>
            <Shot src={meta.cover} alt="" priority sizes="(max-width: 900px) 92vw, 50vw" />
          </div>
        </header>

        <div className={styles.body}>{a.blocks.map(renderBlock)}</div>
      </article>

      <section className={styles.after}>
        <a href={servicePath(locale, meta.service)} className={styles.serviceCard}>
          <span className="meta-label">{copy.relatedService}</span>
          <strong className="display-heavy">{service.h1}</strong>
          <span className={styles.more}>{servicesCopy[locale].labels.startProject} <ServiceIcon name="arrow" /></span>
        </a>
        <div className={styles.ctaCard}>
          <strong className="display-heavy">{copy.ctaTitle}</strong>
          <p>{copy.ctaText}</p>
          <a href="#contact" className={shared.pillLink}>{copy.ctaButton} <ServiceIcon name="external" /></a>
        </div>
      </section>

      <section className={styles.related} aria-label={copy.allArticles}>
        {others.map((o) => (
          <a key={o} href={articlePath(locale, o)} className={styles.card}>
            <Shot src={articleMeta[o].cover} alt="" sizes="(max-width: 900px) 92vw, 40vw" />
            <div className={styles.cardBody}>
              <Meta locale={locale} k={o} />
              <h2 className="display-heavy">{copy.articles[o].title}</h2>
            </div>
          </a>
        ))}
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
