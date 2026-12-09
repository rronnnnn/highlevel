import SiteShell from "@/components/SiteShell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
