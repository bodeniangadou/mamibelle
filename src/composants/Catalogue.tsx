"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { brodes, site, wa, type Brode } from "@/site.config";
import { tailles } from "@/lib/photo";
import Vue from "./Vue";
import Autriche from "./Autriche";

/** Tous les brodés, portés, avec filtre par couleur. Les photos changent toutes seules. */
export default function Catalogue() {
  const [couleur, setCouleur] = useState("");
  const [fiche, setFiche] = useState<Brode>(brodes[0]);
  const [ouverte, setOuverte] = useState(false);
  const [k, setK] = useState(0);
  const boite = useRef<HTMLDialogElement>(null);
  const couleurs = useMemo(() => [...new Map([...brodes].reverse().map((x) => [x.couleur, x.teinte]))].reverse(), []);
  const liste = brodes.filter((x) => !couleur || x.couleur === couleur);
  const n = fiche.photos.length;

  useEffect(() => {
    if (!ouverte || n < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setK((x) => (x + 1) % n), 3000);
    return () => clearTimeout(t);
  }, [ouverte, k, n]);

  return (
    <>
      <div className="filtre" role="group" aria-label="Filtrer par couleur">
        <button aria-pressed={!couleur} onClick={() => setCouleur("")}>Tous</button>
        {couleurs.map(([nom, t]) => (
          <button key={nom} aria-pressed={couleur === nom} onClick={() => setCouleur(nom)}><i style={{ background: t }} />{nom}</button>
        ))}
      </div>
      <div className="catalogue">
        {liste.map((x, i) => (
          <button key={x.nom} className="coupon" onClick={() => { setFiche(x); setK(0); setOuverte(true); boite.current?.showModal(); }}>
            <span className="coupon-img" style={{ "--i": i } as React.CSSProperties}>
              <img {...tailles(x.photos[0], "(max-width: 860px) 46vw, 31vw")} src={x.photos[0]} alt="" loading="lazy" />
              {x.photos[1] && <img className="porte" {...tailles(x.photos[1], "(max-width: 860px) 46vw, 31vw")} src={x.photos[1]} alt="" loading="lazy" />}
            </span>
            <span className="coupon-nom">{x.nom}</span>
            <span className="coupon-marque">{[x.marque, x.type].filter(Boolean).join(", ")}<Autriche /></span>
          </button>
        ))}
      </div>
      <dialog ref={boite} className="fiche" aria-label={`Brodé ${fiche.nom}`} data-lenis-prevent onClose={() => setOuverte(false)} onClick={(e) => e.target === boite.current && boite.current?.close()}>
        <div className="fiche-photo">{ouverte && <Vue key={fiche.nom} src={fiche.photos[k]} pans alt={`Tenue en brodé ${fiche.nom}`} />}</div>
        <div className="fiche-texte">
          <button className="fermer" onClick={() => boite.current?.close()}>Fermer</button>
          <h2>{fiche.nom}</h2>
          <Autriche />
          {(fiche.marque || fiche.type) && <p>{[fiche.marque && `Marque ${fiche.marque}`, fiche.type].filter(Boolean).join(", ")}</p>}
          {n > 1 && (
            <div className="fiche-minis" role="group" aria-label="Choisir une photo">
              {fiche.photos.map((p, i) => <button key={p} aria-pressed={i === k} aria-label={`Photo ${i + 1}`} onClick={() => setK(i)}><img {...tailles(p, "62px")} src={p} alt="" loading="lazy" /></button>)}
            </div>
          )}
          <a className="bouton" href={wa(site.messages.brode(fiche.nom))} target="_blank" rel="noopener">Je veux ce brodé</a>
          <a className="lien" href={wa(site.messages.coudre(fiche.nom))} target="_blank" rel="noopener">Le faire coudre</a>
        </div>
      </dialog>
    </>
  );
}
