import { PageShell } from "@/components/PageShell";
import { PhotoFrame } from "@/components/PhotoFrame";
import { buttonClasses } from "@/components/ButtonLink";
import { Container, Eyebrow } from "@/components/Section";
import { eventPages, type EventPagesContent } from "@/content/event-pages";
import { shop } from "@/content/shop";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n";
import { newTabLinkProps } from "@/lib/links";

/** The sample page for one card, in the visitor's language. */
export function demoUrl(demo: EventPagesContent["demos"][number], locale: Locale, origin = eventPages.demosOrigin): string {
  return `${origin}${demo.path[locale]}`;
}

/** The quote button and the line under it. Same tab, like every other "Request a quote" link (content/shop.ts). */
function QuoteButton({ locale, content }: { locale: Locale; content: EventPagesContent }) {
  return (
    <div className="mt-8">
      <a href={shop.quoteUrl} className={buttonClasses("primary")}>
        {t(content.button, locale)}
      </a>
      <p className="mt-3 text-sm text-ink/75">{t(content.underButton, locale)}</p>
    </div>
  );
}

/** /event-pages (and /es/paginas-de-eventos): the offer, four points, and a card for each sample page. */
export function EventPagesPage({ locale, content = eventPages }: { locale: Locale; content?: EventPagesContent }) {
  return (
    <PageShell locale={locale} route="eventPages">
      <section aria-labelledby="event-pages-heading" className="bg-ivory py-12 sm:py-16">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow>{t(content.kicker, locale)}</Eyebrow>
            <h1 id="event-pages-heading" className="mt-3 font-display text-[2.75rem] font-medium leading-[1.1] text-navy sm:text-6xl">
              {t(content.heading, locale)}
            </h1>
            <p className="mt-4 max-w-xl leading-relaxed text-ink/80">{t(content.intro, locale)}</p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.points.map((point) => (
              <li key={point.lead.en} className="rounded-lg border border-line bg-white p-5 text-[0.9375rem] leading-relaxed text-ink/80">
                <strong className="block font-display text-2xl font-medium leading-tight text-navy">{t(point.lead, locale)}</strong>
                <span className="mt-2 block">{t(point.text, locale)}</span>
              </li>
            ))}
          </ul>
          <QuoteButton locale={locale} content={content} />
        </Container>
      </section>

      <section aria-labelledby="event-pages-demos" className="bg-white py-14 sm:py-20">
        <Container>
          <h2 id="event-pages-demos" className="font-display text-[2.25rem] font-medium leading-[1.1] text-navy sm:text-5xl">
            {t(content.demosHeading, locale)}
          </h2>
          <p className="mt-3 text-ink/75">{t(content.demosNote, locale)}</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {content.demos.map((demo) => (
              <li key={demo.id}>
                <a
                  href={demoUrl(demo, locale, content.demosOrigin)}
                  {...newTabLinkProps}
                  className="group block rounded-lg focus-visible:outline-offset-4"
                  data-demo={demo.id}
                >
                  <PhotoFrame
                    photo={demo.screenshot[locale]}
                    locale={locale}
                    sizes="(min-width: 1024px) 18rem, 50vw"
                    className="aspect-[13/20] border border-line bg-sand shadow-sm transition-shadow group-hover:shadow-md"
                  />
                  <span className="mt-3 inline-flex items-center gap-1 text-[0.9375rem] font-semibold text-navy underline-offset-4 group-hover:underline">
                    {t(demo.label, locale)}
                    <span aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <QuoteButton locale={locale} content={content} />
        </Container>
      </section>
    </PageShell>
  );
}
