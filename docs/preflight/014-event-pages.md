# Preflight 014 · sa-creations · "Event pages" offer

**Repo:** `sa-creations` (www.sacustomcreations.com). **Start after** the sa-events demos are live on production
(`SHOW_DEMOS=true`), because this page links to them.

**Goal:** show S&A's new event-website offer and link to the live demos. **No price anywhere** (Sayra quotes each one).
The only call to action is the existing quote request.

## Hard rules (as always)
- `next` + `eslint-config-next` stay pinned to 16.4.5; never `next upgrade`.
- EN + ES. Spanish below is a draft: Sayra (or Jose) reviews it before merge, using the site's existing
  TRANSLATIONS_REVIEWED gate.
- No shop or payment logic. The button goes to `https://shop.sacustomcreations.com/request` (already in `content/shop.ts`).
- External links use the shared `_blank` helper.
- Never invent facts. Do **not** mention RSVP, prices, how long a page stays up, or printed invitations (none are decided yet).

## What to build
1. **New page** `/event-pages` (ES `/es/paginas-de-eventos`), in the site's existing layout.
2. **Home page:** add an "Event pages" item wherever the site lists what S&A offers, linking to the new page.
   Match the existing items' style. If there's no natural spot, add it to the nav instead and tell me.
3. **Content** in `content/event-pages.ts` (all text `{en, es}`). URLs for the demos in one list there.
4. **Demo cards:** one per demo, with a screenshot of that demo's opening section at phone width (390 px),
   taken from production. Save in `public/` as normal images, log them in the photo log as `kind: 'screenshot'`
   (our own work). Each card links to the demo in a new tab, in the visitor's language (the quinceañera's
   Spanish page is the base link; its English page is `/en`).

## Copy

| Block | EN | ES |
|---|---|---|
| Nav / item label | Event pages | Páginas para eventos |
| Kicker | New from S&A Creations | Nuevo de S&A Creations |
| Heading | A website for your celebration | Una página web para tu celebración |
| Intro | One link with everything your guests need: the date, the place, the schedule and your story. We set it up for you with your photos and details, in English and Spanish. | Un solo enlace con todo lo que tus invitados necesitan: la fecha, el lugar, el programa y tu historia. Nosotros la preparamos con tus fotos y detalles, en inglés y en español. |
| Point 1 | Done for you. Send us your details and photos; we build it. | Hecha para ti. Envíanos tus datos y fotos y nosotros la preparamos. |
| Point 2 | Bilingual. Every page in English and Spanish. | Bilingüe. Cada página en inglés y en español. |
| Point 3 | Private. Not listed on Google or other search engines; only people with your link find it. | Privada. No aparece en Google ni en otros buscadores; solo la encuentra quien tenga tu enlace. |
| Point 4 | Easy to share. One link for texts, social media and invitations. | Fácil de compartir. Un solo enlace para mensajes, redes sociales e invitaciones. |
| Demos heading | See a sample | Mira un ejemplo |
| Demos note | Sample pages with made-up names and stock photos. | Páginas de ejemplo con nombres inventados y fotos de stock. |
| Button | Request a quote | Solicitar cotización |
| Under button | Tell us about your event and we'll get back to you. | Cuéntanos de tu evento y te contactamos. |

**Demo cards** (label EN / ES → path on `https://events.sacustomcreations.com`):
- Engagement / Compromiso → `/demo-engagement`
- Wedding / Boda → `/demo-wedding`
- Quinceañera / Quinceañera → `/demo-quinceanera`
- Baby shower / Baby shower → `/demo-baby-shower`
- Gender reveal / Revelación de género → `/demo-gender-reveal`
- Graduation / Graduación → `/demo-graduation`
- 50th birthday / Cumpleaños 50 → `/demo-50th-birthday`
- Corporate event / Evento corporativo → `/demo-corporate`

Spanish pages link to the demo's Spanish version (`/es`, except the quinceañera, which is Spanish at its base link);
English pages to the English version (`/demo-quinceanera/en` for the quinceañera).

## Commits (one concern each)
1. Content file + new page (EN + ES).
2. Demo screenshots + photo log.
3. Home page item / nav link.
4. Tests.

## Acceptance gates
1. Build, lint, tests pass; versions still exactly 16.4.5.
2. `/event-pages` and `/es/paginas-de-eventos` render; the language switch links between them; both are in the sitemap.
3. A test fails if any text on the page contains `$` or the word "price" / "precio".
4. All 8 demo links resolve (200) in both languages, open in a new tab, and match the visitor's language.
5. The button goes exactly to `https://shop.sacustomcreations.com/request`.
6. Contact form, shop links and season pages unchanged.
7. Looks right at 375 px and 1440 px.
8. Preview only (`--target preview`). Report the preview URL; Jose (and Sayra for the Spanish) review before merge.

**Report back:** preview URL, commits, gate results, where you placed the home-page item.
