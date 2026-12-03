import "./globals.css";
import type { Metadata } from "next";
import { locale } from "@/lib/language";
import { serverZone } from "@/lib/serverFacts";
import { getLanguage } from "@/lib/serverLanguage";
import { PortalLanguage } from "./_components/portalLanguage";
import Navbar from "./_components/(navbar)/Navbar";
import { AlphaNotice } from "./_components/alphaNotice";
import { ReleaseNotes } from "./_components/releaseNotes";

export const metadata: Metadata = {
  title: { default: "Mekka MU Online", template: "%s | Mekka MU Online" },
  description: "Portal oficial do Mekka MU Online. Consulte as regras, o ranking e jogue pelo navegador.",
  icons: { icon: "/img/mekka-mu-online-classica.png" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [language, zone] = await Promise.all([getLanguage(), serverZone().catch(() => null)]);
  return (
    <html lang={locale[language]}>
      <body>
        <Navbar language={language} zone={zone} />
        <AlphaNotice language={language} />
        <main className="site-width site-main"><PortalLanguage language={language}>{children}</PortalLanguage></main>
        <footer className="site-width site-footer">Mekka MU Online</footer>
        <ReleaseNotes language={language} />
      </body>
    </html>
  );
}
