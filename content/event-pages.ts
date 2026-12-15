import type { LocalizedText } from "./types";

/**
 * /event-pages (and /es/paginas-de-eventos): S&A's event websites, with links to the live sample pages
 * on events.sacustomcreations.com. No prices here: Sayra quotes each one, through the shop's quote request.
 */
export type EventPagesContent = {
  /** Search results and shares. */
  page: { title: LocalizedText; description: LocalizedText };
  /** The "Event pages" link on the home page's Event planning card. */
  itemLabel: LocalizedText;
  kicker: LocalizedText;
  heading: LocalizedText;
  intro: LocalizedText;
  /** Each point: a short bold lead, then the sentence after it. */
  points: { lead: LocalizedText; text: LocalizedText }[];
  demosHeading: LocalizedText;
  demosNote: LocalizedText;
  /** The quote button (it links to shop.quoteUrl) and the line under it. */
  button: LocalizedText;
  underButton: LocalizedText;
  /** Where the sample pages live. */
  demosOrigin: string;
  /** One card per sample page. `path` is the page in each language on demosOrigin. */
  demos: { id: string; label: LocalizedText; path: { en: string; es: string } }[];
};


export const eventPages: EventPagesContent = {
  page: {
    title: { en: "Event pages", es: "Páginas para eventos" },
    description: {
      en: "One link with everything your guests need: the date, the place, the schedule and your story. We set it up for you with your photos and details, in English and Spanish.",
      es: "Un solo enlace con todo lo que tus invitados necesitan: la fecha, el lugar, el programa y tu historia. Nosotros la preparamos con tus fotos y detalles, en inglés y en español.",
    },
  },
  itemLabel: { en: "Event pages", es: "Páginas para eventos" },
  kicker: { en: "New from S&A Creations", es: "Nuevo de S&A Creations" },
  heading: { en: "A website for your celebration", es: "Una página web para tu celebración" },
  intro: {
    en: "One link with everything your guests need: the date, the place, the schedule and your story. We set it up for you with your photos and details, in English and Spanish.",
    es: "Un solo enlace con todo lo que tus invitados necesitan: la fecha, el lugar, el programa y tu historia. Nosotros la preparamos con tus fotos y detalles, en inglés y en español.",
  },
  points: [
    {
      lead: { en: "Done for you.", es: "Hecha para ti." },
      text: { en: "Send us your details and photos; we build it.", es: "Envíanos tus datos y fotos y nosotros la preparamos." },
    },
    {
      lead: { en: "Bilingual.", es: "Bilingüe." },
      text: { en: "Every page in English and Spanish.", es: "Cada página en inglés y en español." },
    },
    {
      lead: { en: "Private.", es: "Privada." },
      text: {
        en: "Not listed on Google or other search engines; only people with your link find it.",
        es: "No aparece en Google ni en otros buscadores; solo la encuentra quien tenga tu enlace.",
      },
    },
    {
      lead: { en: "Easy to share.", es: "Fácil de compartir." },
      text: { en: "One link for texts, social media and invitations.", es: "Un solo enlace para mensajes, redes sociales e invitaciones." },
    },
  ],
  demosHeading: { en: "See a sample", es: "Mira un ejemplo" },
  demosNote: { en: "Sample pages with made-up names and stock photos.", es: "Páginas de ejemplo con nombres inventados y fotos de stock." },
  button: { en: "Request a quote", es: "Solicitar cotización" },
  underButton: { en: "Tell us about your event and we'll get back to you.", es: "Cuéntanos de tu evento y te contactamos." },
  demosOrigin: "https://events.sacustomcreations.com",
  demos: [
    {
      id: "engagement",
      label: { en: "Engagement", es: "Compromiso" },
      path: { en: "/demo-engagement", es: "/demo-engagement/es" },
    },
    {
      id: "wedding",
      label: { en: "Wedding", es: "Boda" },
      path: { en: "/demo-wedding", es: "/demo-wedding/es" },
    },
    {
      id: "quinceanera",
      label: { en: "Quinceañera", es: "Quinceañera" },
      // The quinceañera is Spanish at its base link; English is /en.
      path: { en: "/demo-quinceanera/en", es: "/demo-quinceanera" },
    },
    {
      id: "baby-shower",
      label: { en: "Baby shower", es: "Baby shower" },
      path: { en: "/demo-baby-shower", es: "/demo-baby-shower/es" },
    },
    {
      id: "gender-reveal",
      label: { en: "Gender reveal", es: "Revelación de género" },
      path: { en: "/demo-gender-reveal", es: "/demo-gender-reveal/es" },
    },
    {
      id: "graduation",
      label: { en: "Graduation", es: "Graduación" },
      path: { en: "/demo-graduation", es: "/demo-graduation/es" },
    },
    {
      id: "50th-birthday",
      label: { en: "50th birthday", es: "Cumpleaños 50" },
      path: { en: "/demo-50th-birthday", es: "/demo-50th-birthday/es" },
    },
    {
      id: "corporate",
      label: { en: "Corporate event", es: "Evento corporativo" },
      path: { en: "/demo-corporate", es: "/demo-corporate/es" },
    },
  ],
};
