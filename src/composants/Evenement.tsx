"use client";
import { useEffect, useRef, useState } from "react";
import { site, wa } from "@/site.config";
import Vue from "./Vue";

const TEMPS = 2300; // chaque photo reste 2,3 s
const MESURES = 3; // et chaque tenue, 3 temps

/** Un événement, du début à la fin en MB : les tenues se suivent toutes seules, comme un film. */
export default function Evenement() {
  const { tenues, moment, titre, texte, signature } = site.evenement;
  const [{ t, temps }, setOu] = useState({ t: 0, temps: 0 });
  const [visible, setVisible] = useState(false);
  const [cadres, setCadres] = useState(2); // sur téléphone : une grande photo et la suivante en petit ; trois photos sur grand écran
  useEffect(() => {
    const m = matchMedia("(max-width: 860px), (max-aspect-ratio: 1/1)"), f = () => setCadres(m.matches ? 2 : 3);
    f(); m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  const section = useRef<HTMLElement>(null);
  const x0 = useRef<number | null>(null);
  const aller = (i: number) => setOu({ t: (i + tenues.length) % tenues.length, temps: 0 });

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    // La tenue suivante est chargée d'avance, pour ne jamais voir de vide.
    tenues[(t + 1) % tenues.length].photos.slice(0, cadres).forEach((p) => { new Image().src = p; });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const m = setTimeout(() => setOu(temps + 1 < MESURES ? { t, temps: temps + 1 } : { t: (t + 1) % tenues.length, temps: 0 }), TEMPS);
    return () => clearTimeout(m);
  }, [t, temps, visible, tenues, cadres]);

  const tenue = tenues[t], n = tenue.photos.length, pas = cadres === 2 ? 1 : n >= 6 ? 3 : n === 5 ? 2 : 1;
  // On touche la photo : la suivante arrive, puis la tenue suivante.
  const photoSuivante = () => (temps + 1 < Math.ceil(n / pas) ? setOu({ t, temps: temps + 1 }) : aller(t + 1));
  const photo = (j: number) => tenue.photos[(temps * pas + j) % n];
  return (
    <section className={"evenement" + (visible ? " joue" : "")} ref={section} data-sans-wa style={{ "--ton": tenue.fond } as React.CSSProperties} aria-label={titre}>
      <div className="ev-texte">
        <p className="ev-moment">{moment}</p>
        <h2>{titre}</h2>
        <p>{texte}</p>
        <p className="ev-nom" key={tenue.nom}>{tenue.nom}<small>{signature}</small></p>
        <a className="bouton clair" href={wa(site.messages.tenue(tenue.nom))} target="_blank" rel="noopener">Je veux cette tenue</a>
      </div>
      <div className="ev-scene"
        onPointerDown={(e) => { x0.current = e.clientX; }}
        onPointerUp={(e) => { const d = e.clientX - (x0.current ?? e.clientX); x0.current = null; if (Math.abs(d) > 45) aller(t - Math.sign(d)); else if (Math.abs(d) < 10) photoSuivante(); }}>
        {[0, 1, 2].slice(0, cadres).map((j) => (
          <div key={j} className={"ev-cadre c" + j}><Vue src={photo(j)} pans={temps === 0} alt={j ? "" : `Tenue ${tenue.nom}, en brodé MB`} /></div>
        ))}
      </div>
      <div className="ev-fil" role="group" aria-label="Les tenues de l’événement">
        {tenues.map((x, i) => (
          <button key={x.nom} aria-pressed={i === t} aria-label={`Tenue ${x.nom}`} onClick={() => aller(i)}>
            <img src={x.mini} alt="" loading="lazy" />
            <span>{x.nom}</span>
            <i key={i === t ? "oui" : "non"} style={{ animationDuration: `${TEMPS * MESURES}ms` }} />
          </button>
        ))}
      </div>
    </section>
  );
}
