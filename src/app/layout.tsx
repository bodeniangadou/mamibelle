import type { Metadata, Viewport } from "next";
import Cadre from "@/composants/Cadre";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "MB Mamibelle, la référence du brodé à Bamako", template: "%s | MB Mamibelle" },
  description: "Brodés de luxe HKG, couture sur mesure et wousoulan. Baco-Djicoroni, Bamako.",
  // Concept non officiel : on demande à Google de ne pas l'afficher.
  // À enlever le jour où MB adopte le site.
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const themeAvantAffichage = `try{if(localStorage.getItem("mb-theme")==="nuit")document.documentElement.dataset.theme="nuit"}catch(e){}`;

export default function Racine({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeAvantAffichage }} />
      </head>
      <body><Cadre>{children}</Cadre></body>
    </html>
  );
}
