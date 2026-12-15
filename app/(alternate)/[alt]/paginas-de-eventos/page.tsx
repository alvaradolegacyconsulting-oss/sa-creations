import { EventPagesPage } from "@/components/EventPagesPage";
import { alternateLocale } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("eventPages", alternateLocale);

export default function Page() {
  return <EventPagesPage locale={alternateLocale} />;
}
