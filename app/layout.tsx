import "./globals.css";
import { headers } from "next/headers";
import { isMobileClient } from "@/lib/mobileClient";
import { GameDevice } from "./_components/gameLink";
import type { Metadata } from "next";
import { brandImage, siteUrl } from "@/lib/seo";
import { locale } from "@/lib/language";
import { serverZone } from "@/lib/serverFacts";
import { getLanguage } from "@/lib/serverLanguage";
import { PortalLanguage } from "./_components/portalLanguage";
import Navbar from "./_components/(navbar)/Navbar";
import { AlphaNotice } from "./_components/alphaNotice";
import { ReleaseNotes } from "./_components/releaseNotes";

export const metadata: Metadata = {
  title: { default: "Mekka MU Online", template: "%s | Mekka MU Online" },
  metadataBase: new URL(siteUrl),
  icons: { icon: brandImage },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [language, zone, requestHeaders] = await Promise.all([getLanguage(), serverZone().catch(() => null), headers()]);
  return (
    <html lang={locale[language]}>
      <body>
        <PortalLanguage language={language}><GameDevice mobile={isMobileClient(requestHeaders)}>
        <Navbar language={language} zone={zone} />
        <AlphaNotice language={language} />
        <main className="site-width site-main">{children}</main>
        <footer className="site-width site-footer">Mekka MU Online</footer>
        <ReleaseNotes language={language} />
        </GameDevice></PortalLanguage>
      </body>
    </html>
  );
}
