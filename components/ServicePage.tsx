import Reveal from "@/components/Reveal";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { dictionaries, localePath, type Locale } from "@/lib/i18n";
import { serviceKeys, servicePath, servicesCopy, type ServiceKey } from "@/lib/services";
import { buildServiceJsonLd } from "@/lib/seo";

export default function ServicePage({ locale, serviceKey }: { locale: Locale; serviceKey: ServiceKey }) {
  const copy = servicesCopy[locale];
  const page = copy.pages[serviceKey];
  const { labels } = copy;
  const work = dictionaries[locale].work;
  const home = localePath[locale];
  const others = serviceKeys.filter((k) => k !== serviceKey);

  return (
    <main className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildServiceJsonLd(locale, serviceKey)).replace(/</g, "\\u003c"),
        }}
      />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href={home} className="display-heavy text-xl text-foreground">
          High Level
        </a>
        <a
          href="#contact"
          className="rounded-full border border-foreground/60 px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          {labels.startProject}
        </a>
      </header>

      {/* intro */}
      <section className="relative px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="meta-label flex flex-wrap gap-2">
            <a href={home} className="transition-opacity hover:opacity-100">
              {labels.home}
            </a>
            <span aria-hidden="true">/</span>
            <span>{labels.services}</span>
          </nav>
          <h1 className="display-heavy text-float mt-8 text-[11vw] text-foreground sm:text-6xl md:text-7xl">
            <span className="text-gradient pb-[0.08em]">{page.h1}</span>
          </h1>
          <div className="mt-10 flex max-w-2xl flex-col gap-5 text-base leading-relaxed text-foreground-dim/85 sm:text-lg">
            {page.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* deliverables */}
      <section className="border-t border-hairline px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <Reveal y={24}>
            <h2 className="display-heavy text-4xl text-foreground sm:text-5xl">{labels.deliverables}</h2>
          </Reveal>
          <ul className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {page.deliverables.map((item, i) => (
              <li key={i} className="flex gap-4 border-t border-hairline pt-5">
                <span className="section-number pt-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* process */}
      <section className="border-t border-hairline px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <Reveal y={24}>
            <h2 className="display-heavy text-4xl text-foreground sm:text-5xl">{labels.process}</h2>
          </Reveal>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2">
            {copy.process.map((step, i) => (
              <li key={i}>
                <span className="section-number">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display-heavy mt-3 text-2xl text-foreground">{step.title}</h3>
                <p className="mt-3 text-foreground-dim/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* faq */}
      <section className="border-t border-hairline px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <Reveal y={24}>
            <h2 className="display-heavy text-4xl text-foreground sm:text-5xl">{labels.faq}</h2>
          </Reveal>
          <div className="mt-12 flex flex-col">
            {page.faqs.map((f, i) => (
              <details key={i} className="group border-t border-hairline py-6 last:border-b">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg text-foreground [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-foreground-dim/60 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-foreground-dim/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* portfolio */}
      <section className="border-t border-hairline px-6 py-20 md:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-6">
          <h2 className="display-heavy text-4xl text-foreground sm:text-5xl">{labels.portfolioHeading}</h2>
          <p className="max-w-xl text-foreground-dim/80">{labels.portfolioText}</p>
          <a
            href={work.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-foreground px-8 py-4 text-sm font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            {labels.portfolioCta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* other services */}
      <section className="border-t border-hairline px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <span className="meta-label">{labels.otherServices}</span>
          <ul className="mt-8 flex flex-col">
            {others.map((k) => (
              <li key={k} className="border-t border-hairline last:border-b">
                <a
                  href={servicePath(locale, k)}
                  className="flex items-center justify-between py-5 text-xl text-foreground-dim/85 transition-colors hover:text-foreground sm:text-2xl"
                >
                  <span className="display-heavy">{copy.pages[k].name}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
