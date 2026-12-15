// Every content export, in one object. The production gates walk all of it, so a new content file
// only needs adding here. Relative imports only (loaded under tsx).
import { contact } from "./contact";
import { eventPages } from "./event-pages";
import { gallery } from "./gallery";
import { hero } from "./hero";
import { headerNav, navLabels, notFound } from "./navigation";
import { openQuestions } from "./pending";
import { redirects } from "./redirects";
import { seasonal } from "./seasonal";
import { services, servicesSection } from "./services";
import { shop } from "./shop";
import { site } from "./site";
import { story } from "./story";
import { values } from "./values";

export const content = {
  site,
  hero,
  values,
  servicesSection,
  services,
  seasonal,
  gallery,
  story,
  contact,
  eventPages,
  shop,
  headerNav,
  navLabels,
  notFound,
  redirects,
  openQuestions,
};
