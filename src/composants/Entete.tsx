"use client";
import { useEffect, useState } from "react";
import { site, wa } from "@/site.config";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { Lien } from "./Cadre";
import { IconeWhatsApp } from "./Icones";

const liens = [
  ["/brode", "Brodé"],
  ["/couture", "Couture"],
  ["/wousoulan", "Wousoulan"],
  ["/clientes", "Chic clientes"],
  ["/mamibelle", "Mamibelle"],
  ["/contact", "Contact"],
];

export default function Entete() {
  const chemin = usePathname();
  const [nuit, setNuit] = useState(false);
  const [menu, setMenu] = useState(false);
  const [bas, setBas] = useState(false);
  const [fin, setFin] = useState(false);

  useEffect(() => {
    setNuit(document.documentElement.dataset.theme === "nuit");
    const f = () => {
      setBas(scrollY > innerHeight * 0.6);
      const pied = document.getElementById("contact");
      // Le bouton flottant s'efface là où il y a déjà un bouton WhatsApp ou un formulaire.
      const gene = [...document.querySelectorAll("[data-sans-wa]")].some((x) => { const r = x.getBoundingClientRect(); return r.top < innerHeight - 60 && r.bottom > innerHeight - 90; });
      setFin(gene || !!pied && pied.getBoundingClientRect().top < innerHeight * 0.7);
    };
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, [chemin]);

  const changer = (e: React.MouseEvent) => {
    const racine = document.documentElement;
    const suivant = !nuit;
    const appliquer = () => {
      if (suivant) racine.dataset.theme = "nuit";
      else delete racine.dataset.theme;
    };
    setNuit(suivant);
    try {
      localStorage.setItem("mb-theme", suivant ? "nuit" : "jour");
    } catch {}
    const doc = document as Document & { startViewTransition?: (f: () => void) => unknown };
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return appliquer();
    racine.style.setProperty("--x", e.clientX + "px");
    racine.style.setProperty("--y", e.clientY + "px");
    doc.startViewTransition(appliquer);
  };

  return (
    <>
      <header className={"entete" + (bas || menu || chemin !== "/" ? " pleine" : "")}>
        <Lien href="/" aria-label="MB, accueil" onClick={() => setMenu(false)}>
          <Logo className="entete-logo" />
        </Lien>
        <nav className={menu ? "ouvert" : ""} aria-label="Menu principal" id="menu">
          {liens.map(([h, t]) => (
            <Lien key={h} href={h} aria-current={chemin === h ? "page" : undefined} onClick={() => setMenu(false)}>{t}</Lien>
          ))}
        </nav>
        <div className="entete-actions">
          <button className="astre" onClick={changer} aria-label={nuit ? "Passer au thème jour" : "Passer au thème nuit"}>
            <span data-nuit={nuit} />
          </button>
          <button className="menu-btn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu">
            {menu ? "Fermer" : "Menu"}
          </button>
        </div>
      </header>
      <a className={"wa-fixe" + (bas && !fin ? " la" : "")} href={wa(site.messages.general)} target="_blank" rel="noopener" aria-label="Écrire à MB sur WhatsApp">
        <IconeWhatsApp />
      </a>
    </>
  );
}
