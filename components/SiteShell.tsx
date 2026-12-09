import { Inter } from "next/font/google";
import "@/app/globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import DotField from "@/components/DotField";
import Preloader from "@/components/Preloader";
import { DictProvider } from "@/components/DictProvider";
import { dictionaries, type Locale } from "@/lib/i18n";
import { buildJsonLd } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
});

export default function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale} className={`${inter.variable} h-full`}>
      <body className="min-h-full antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildJsonLd(locale)).replace(/</g, "\\u003c"),
          }}
        />
        <DictProvider dict={dictionaries[locale]}>
          <Preloader />
          <DotField />
          <SmoothScroll>{children}</SmoothScroll>
        </DictProvider>
      </body>
    </html>
  );
}
