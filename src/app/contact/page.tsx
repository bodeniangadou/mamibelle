import type { Metadata } from "next";
import { Reseaux } from "@/composants/Pied";
import { site, wa } from "@/site.config";

export const metadata: Metadata = { title: "Contact" };

export default function PageContact() {
  const m = site.messages;
  const sujets: [string, string][] = [["Un brodé", "Bonjour MB, je cherche un brodé. Voici la couleur que j’aimerais : "], ["Une tenue sur mesure", m.couture], ["Du wousoulan", m.wousoulan], ["Autre chose", m.general]];
  return (
    <>
      <section className="tete">
        <h1>Que cherchez-vous&nbsp;?</h1>
        <p>Touchez une ligne : WhatsApp s’ouvre, le message est déjà écrit.</p>
      </section>
      <section className="page-corps">
        <ul className="reseaux sujets">
          {sujets.map(([t, msg]) => <li key={t}><a href={wa(msg)} target="_blank" rel="noopener"><span>{t}</span><span>WhatsApp</span></a></li>)}
        </ul>
        <div className="coordonnees">
          <div><h2>Appeler</h2><a className="lien" href={`tel:${site.telephone.replace(/\s/g, "")}`}>{site.telephone}</a></div>
          <div><h2>Venir</h2><p>{site.quartier}</p>{site.horaires && <p>{site.horaires}</p>}<a className="lien" href={site.carte} target="_blank" rel="noopener">Ouvrir la carte</a></div>
        </div>
        <Reseaux />
      </section>
    </>
  );
}
