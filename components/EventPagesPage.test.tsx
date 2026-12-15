// @vitest-environment jsdom
import { existsSync } from "node:fs";
import { join } from "node:path";
import { render, screen, within } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { EventPagesPage } from "@/components/EventPagesPage";
import { ServicesSection } from "@/components/ServicesSection";
import { eventPages } from "@/content/event-pages";
import { shop } from "@/content/shop";
import { locales, type Locale } from "@/content/types";
import { findTexts } from "@/lib/gates";
import { t } from "@/lib/i18n";
import { otherLocale, pagePaths, routes } from "@/lib/routes";
import { sitemapEntries } from "@/lib/seo";

beforeAll(() => {
  // jsdom has no matchMedia (the phone menu uses it).
  window.matchMedia ??= ((query: string) =>
    ({ matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {} }) as unknown as MediaQueryList);
});

/** No price on this page (preflight 014): a dollar sign, "price"/"pricing" or "precio" in any form. */
const PRICE = /\$|pric(e|ing)|precio/i;

describe("no price anywhere on Event pages (gate 3)", () => {
  it("the check catches a price", () => {
    for (const text of ["From $150", "Ask about pricing", "Precio especial", "PRICE"]) expect(text).toMatch(PRICE);
    expect("Request a quote").not.toMatch(PRICE);
  });

  it("no text in content/event-pages.ts, in either language", () => {
    const texts = findTexts(eventPages, "eventPages").flatMap(({ path, text }) => [
      [`${path}.en`, text.en],
      [`${path}.es`, text.es ?? ""],
    ]);
    expect(texts.length).toBeGreaterThan(30);
    expect(texts.filter(([, text]) => PRICE.test(text))).toEqual([]);
  });

  it.each(locales)("nothing on the rendered page (%s), alt text and link text included", (locale) => {
    const { container } = render(<EventPagesPage locale={locale} />);
    const alts = [...container.querySelectorAll("img")].map((img) => img.getAttribute("alt") ?? "");
    expect([container.textContent ?? "", ...alts].filter((text) => PRICE.test(text))).toEqual([]);
  });
});

describe.each(locales)("Event pages (%s)", (locale: Locale) => {
  it("renders the heading, the four points and both quote buttons, which go exactly to the quote request (gate 5)", () => {
    render(<EventPagesPage locale={locale} />);
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { level: 1, name: t(eventPages.heading, locale) })).toBeTruthy();
    for (const point of eventPages.points) expect(main.getByText(t(point.lead, locale))).toBeTruthy();
    // The footer has its own "Request a quote" link (unchanged); these are the two on the page.
    const buttons = main.getAllByRole("link", { name: t(eventPages.button, locale) });
    expect(buttons).toHaveLength(2);
    for (const button of buttons) {
      expect(button.getAttribute("href")).toBe("https://shop.sacustomcreations.com/request");
      expect(button.getAttribute("href")).toBe(shop.quoteUrl);
    }
  });

  it("has a card for each of the 8 samples, in this language, opening in a new tab (gate 4)", () => {
    const { container } = render(<EventPagesPage locale={locale} />);
    const cards = [...container.querySelectorAll<HTMLAnchorElement>("a[data-demo]")];
    expect(cards.map((card) => card.dataset.demo)).toEqual([
      "engagement",
      "wedding",
      "quinceanera",
      "baby-shower",
      "gender-reveal",
      "graduation",
      "50th-birthday",
      "corporate",
    ]);
    for (const card of cards) {
      const demo = eventPages.demos.find(({ id }) => id === card.dataset.demo)!;
      const href = card.getAttribute("href")!;
      expect(href).toBe(`https://events.sacustomcreations.com${demo.path[locale]}`);
      // The quinceañera is Spanish at its base link; every other sample is English at its base link.
      const spanishAtBase = demo.id === "quinceanera";
      if (locale === "es") expect(href.endsWith("/es")).toBe(!spanishAtBase);
      else expect(href.endsWith("/en")).toBe(spanishAtBase);
      expect(card.getAttribute("target")).toBe("_blank");
      expect(card.getAttribute("rel")).toBe("noopener noreferrer");
      expect(within(card).getByText(t(demo.label, locale))).toBeTruthy();
    }
  });

  it("shows each sample's screenshot in this language, with alt text, from a file in public/", () => {
    render(<EventPagesPage locale={locale} />);
    for (const demo of eventPages.demos) {
      const shot = demo.screenshot[locale];
      expect(shot.kind).toBe("screenshot");
      expect(shot.src).toBe(`/images/event-pages/demo-${demo.id}-${locale}.jpg`);
      expect(existsSync(join(process.cwd(), "public", shot.src!))).toBe(true);
      expect(screen.getByAltText(t(shot.alt, locale))).toBeTruthy();
    }
  });

  it("its language switch links to the other language's Event pages (gate 2)", () => {
    const { container } = render(<EventPagesPage locale={locale} />);
    const other = routes.eventPages[otherLocale(locale)];
    expect(container.querySelector(`a[href="${other}"]`)).not.toBeNull();
  });

  it("the home page's Event planning card links to it (same site, same tab)", () => {
    render(<ServicesSection locale={locale} />);
    const link = screen.getByRole("link", { name: t(eventPages.itemLabel, locale) });
    expect(link.getAttribute("href")).toBe(routes.eventPages[locale]);
    expect(link.hasAttribute("target")).toBe(false);
  });
});

describe("Event pages routes (gate 2)", () => {
  it("are /event-pages and /es/paginas-de-eventos, both built and both in the sitemap", () => {
    expect(routes.eventPages).toEqual({ en: "/event-pages", es: "/es/paginas-de-eventos" });
    expect(pagePaths).toEqual(expect.arrayContaining(["/event-pages", "/es/paginas-de-eventos"]));
    const urls = sitemapEntries("https://example.com", ["en", "es"]).map(({ url }) => url);
    expect(urls).toEqual(expect.arrayContaining(["https://example.com/event-pages", "https://example.com/es/paginas-de-eventos"]));
  });
});
