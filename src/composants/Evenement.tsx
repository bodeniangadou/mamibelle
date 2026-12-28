"use client";
import { useEffect, useRef, useState } from "react";
import { site, wa } from "@/site.config";

const TEMPS = 2300; // chaque photo reste 2,3 s
const MESURES = 3; // et chaque tenue, 3 temps
const PANS = 6;

/** Un cadre : la nouvelle photo se déroule en pans de tissu (nouvelle tenue) ou se fond (même tenue). */
function Vue({ src, pans, alt }: { src: string; pans: boolean; alt: string }) {
  const [vue, setVue] = useState({ src, avant: "", pans: false });
  useEffect(() => {
    let mort = false;
    const im = new Image();
    im.src = src;
    im.decode().catch(() => {}).then(() => { if (!mort) setVue((v) => (v.src === src ? v : { src, avant: v.src, pans })); });
    return () => { mort = true; };
  }, [src, pans]);
  return (
    <div className="ev-vue">
      {vue.avant && <img src={vue.avant} alt="" />}
      <img key={vue.src} className={vue.avant ? (vue.pans ? "attend" : "fond") : ""} src={vue.src} alt={alt} loading="lazy" draggable={false} />
      {vue.pans && Array.from({ length: PANS }, (_, i) => (
        <i key={vue.src + i} style={{ "--i": i, left: `${(i * 100) / PANS}%`, backgroundImage: `url(${vue.src})`, backgroundSize: `${PANS * 100}% 100%`, backgroundPosition: `${(i * 100) / (PANS - 1)}% 0` } as React.CSSProperties} />
      ))}
    </div>
  );
}

/** Un événement, du début à la fin en MB : les tenues se suivent toutes seules, comme un film. */
export default function Evenement() {
  const { tenues, titre, texte } = site.evenement;
  const [{ t, temps }, setOu] = useState({ t: 0, temps: 0 });
  const [visible, setVisible] = useState(false);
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
    tenues[(t + 1) % tenues.length].photos.slice(0, 3).forEach((p) => { new Image().src = p; });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const m = setTimeout(() => setOu(temps + 1 < MESURES ? { t, temps: temps + 1 } : { t: (t + 1) % tenues.length, temps: 0 }), TEMPS);
    return () => clearTimeout(m);
  }, [t, temps, visible, tenues]);

  const tenue = tenues[t], n = tenue.photos.length, pas = n >= 6 ? 3 : n === 5 ? 2 : 1;
  const photo = (j: number) => tenue.photos[(temps * pas + j) % n];
  return (
    <section className={"evenement" + (visible ? " joue" : "")} ref={section} style={{ "--ton": tenue.fond } as React.CSSProperties} aria-label={titre}>
      <div className="ev-texte">
        <h2>{titre}</h2>
        <p>{texte}</p>
        <p className="ev-nom" key={tenue.nom}>{tenue.nom}</p>
        <a className="bouton clair" href={wa(site.messages.tenue(tenue.nom))} target="_blank" rel="noopener">Je veux cette tenue</a>
      </div>
      <div className="ev-scene"
        onPointerDown={(e) => { x0.current = e.clientX; }}
        onPointerUp={(e) => { const d = e.clientX - (x0.current ?? e.clientX); x0.current = null; if (Math.abs(d) > 45) aller(t - Math.sign(d)); }}>
        {[0, 1, 2].map((j) => (
          <div key={j} className={"ev-cadre c" + j}><Vue src={photo(j)} pans={temps === 0} alt={j ? "" : `Tenue ${tenue.nom}, en brodé MB`} /></div>
        ))}
      </div>
      <div className="ev-fil" role="group" aria-label="Les tenues de l’événement">
        {tenues.map((x, i) => (
          <button key={x.nom} aria-pressed={i === t} aria-label={`Tenue ${x.nom}`} onClick={() => aller(i)}>
            <img src={x.mini} alt="" loading="lazy" />
            <i key={i === t ? "oui" : "non"} style={{ animationDuration: `${TEMPS * MESURES}ms` }} />
          </button>
        ))}
      </div>
    </section>
  );
}
