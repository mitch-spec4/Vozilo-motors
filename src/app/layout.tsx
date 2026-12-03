import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Suspense } from "react";
import { Header, HeaderFallback } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { SearchProvider } from "@/components/search/SearchProvider";
import { SavedProvider } from "@/components/vehicles/SavedProvider";
import { EnquiryProvider } from "@/components/enquiry/EnquiryProvider";
import { EnquiryLauncher } from "@/components/enquiry/EnquiryLauncher";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { FormsConfigProvider } from "@/components/forms/FormsConfig";
import { BusinessProvider } from "@/components/layout/BusinessProvider";
import { getDeliveryMode } from "@/lib/forms/config";
import { allowIndexing, siteUrl } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { business, seoDescription } = await getSiteSettings();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${business.name} — Premium Vehicles, Importation & Sale on Behalf`, template: `%s | ${business.name}` },
    description: seoDescription,
    applicationName: business.name,
    alternates: { canonical: "./" },
    openGraph: { type: "website", locale: "en_KE", siteName: business.name },
    twitter: { card: "summary_large_image" },
    robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "dark",
};

async function HeaderData() {
  const { business, logoUrl, announcement } = await getSiteSettings();
  return <Header business={business} logoUrl={logoUrl} announcement={announcement} />;
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { business } = await getSiteSettings();
  return (
    <html lang="en-KE" className={`${manrope.variable} ${fraunces.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-ink text-white">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <MotionProvider>
          <BusinessProvider business={business}>
          <FormsConfigProvider mode={getDeliveryMode()}>
          <SearchProvider>
          <SavedProvider>
          <EnquiryProvider>
          <ScrollProgress />
          <Suspense fallback={<HeaderFallback />}>
            <HeaderData />
          </Suspense>
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <Suspense fallback={null}>
            <EnquiryLauncher />
          </Suspense>
          </EnquiryProvider>
          </SavedProvider>
          </SearchProvider>
          </FormsConfigProvider>
          </BusinessProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
