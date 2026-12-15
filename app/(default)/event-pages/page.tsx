import { EventPagesPage } from "@/components/EventPagesPage";
import { defaultLocale } from "@/content/types";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("eventPages", defaultLocale);

export default function Page() {
  return <EventPagesPage locale={defaultLocale} />;
}
