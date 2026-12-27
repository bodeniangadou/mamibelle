"use client";
import { usePathname } from "next/navigation";
import { site, wa } from "@/site.config";
import Logo from "./Logo";
import { Lien } from "./Cadre";

export function Reseaux() {
  return (
    <ul className="reseaux">
      {site.reseaux.map((r) => (
        <li key={r.compte}><a href={r.lien} target="_blank" rel="noopener"><span>{r.nom}</span><span>{r.compte}</span></a></li>
      ))}
    </ul>
  );
}

export default function Pied() {
  const contact = usePathname() === "/contact";
  return (
    <footer className="contact" id="contact">
      {!contact && (
        <>
          <div className="contact-haut">
            <h2>Venez toucher<br />le brodé.</h2>
            <div>
              <p>{site.quartier}</p>
              <div className="actions">
                <a className="bouton" href={wa(site.messages.general)} target="_blank" rel="noopener">Écrire sur WhatsApp</a>
                <a className="lien" href={`tel:${site.telephone.replace(/\s/g, "")}`}>Appeler le {site.telephone}</a>
              </div>
            </div>
          </div>
          <Reseaux />
        </>
      )}
      <div className="signature">
        <Lien href="/" aria-label="Accueil"><Logo className="signature-logo" /></Lien>
        <p>{site.concept}{site.auteur && ` Design : ${site.auteur}.`}<br />{site.credits}</p>
      </div>
    </footer>
  );
}
