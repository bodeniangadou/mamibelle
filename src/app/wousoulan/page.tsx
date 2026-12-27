import type { Metadata } from "next";
import Fumee from "@/composants/Fumee";
import Provisoire from "@/composants/Provisoire";
import { site, wa } from "@/site.config";

export const metadata: Metadata = { title: "MB Wousoulan" };

export default function PageWousoulan() {
  const w = site.wousoulan;
  return (
    <div className="sombre">
      <Fumee>
        <h1>MB Wousoulan</h1>
        <p>{w.intro}</p>
        <a className="bouton clair" href={wa(site.messages.wousoulan)} target="_blank" rel="noopener">Commander</a>
      </Fumee>
      <section className="senteurs">
        {w.senteurs.map((s) => (
          <a key={s.nom} href={wa(site.messages.senteur(s.nom))} target="_blank" rel="noopener">
            <img src={s.image} alt="" loading="lazy" />
            <h2>{s.nom}</h2>
            <p>{s.texte}</p>
            <span>Demander sur WhatsApp</span>
          </a>
        ))}
        <Provisoire />
      </section>
      <section className="etapes">
        <h2>Le bon geste</h2>
        <ol>{w.gestes.map((e) => <li key={e.nom}><h3>{e.nom}</h3><p>{e.texte}</p></li>)}</ol>
      </section>
    </div>
  );
}
