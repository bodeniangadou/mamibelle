"use client";
import { useEffect, useRef, useState } from "react";
import { brodes as tous, eventail, site, wa } from "@/site.config";
import { tailles } from "@/lib/photo";
import { Lien } from "./Cadre";
import Autriche from "./Autriche";

const brodes = tous.slice(0, eventail);

/** Le nuancier : les brodés s'ouvrent en éventail et passent au centre un par un, tout seuls. */
export default function Rayon() {
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(false);
  const [pause, setPause] = useState(false);
  const boite = useRef<HTMLElement>(null);
  const x0 = useRef<number | null>(null);
  const n = brodes.length, b = brodes[i];
  const choisir = (k: number) => { setI((k + n) % n); setPause(true); };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(boite.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => { setPause(false); setI((k) => (k + 1) % n); }, pause ? 7000 : 2800);
    return () => clearTimeout(t);
  }, [i, visible, pause, n]);

  return (
    <section className={"rayon" + (visible ? " ouvre" : "")} ref={boite} data-sans-wa>
      <div className="rayon-tete">
        <h2>MB Brodé</h2>
        <p>{site.brode.accueil}</p>
      </div>
      <div className="eventail"
        onPointerDown={(e) => { x0.current = e.clientX; }}
        onPointerUp={(e) => { const d = e.clientX - (x0.current ?? e.clientX); x0.current = null; if (Math.abs(d) > 40) choisir(i - Math.sign(d)); }}>
        {brodes.map((x, k) => {
          const d = ((k - i + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
          return (
            <button key={x.nom} tabIndex={-1} aria-hidden="true" className={d ? "" : "centre"} onClick={() => d && Math.abs(d) < 4 && choisir(k)}
              style={{ "--d": d, zIndex: 20 - Math.abs(d), opacity: Math.abs(d) > 3 ? 0 : 1 } as React.CSSProperties}>
              <img {...tailles(x.photos[0], "(max-width: 860px) 280px, 340px")} src={x.photos[0]} alt="" loading="lazy" draggable={false} />
            </button>
          );
        })}
      </div>
      <div className="rayon-pied">
        <div className="teintes" role="group" aria-label="Choisir un brodé">
          {brodes.map((x, k) => (
            <button key={x.nom} aria-pressed={k === i} aria-label={`Brodé ${x.nom}`} onClick={() => choisir(k)}><span style={{ background: x.teinte }} /></button>
          ))}
        </div>
        <p className="brode-nom"><b key={b.nom}>{b.nom}<Autriche /></b></p>
        <div className="actions">
          <a className="bouton" href={wa(site.messages.brode(b.nom))} target="_blank" rel="noopener">Je veux ce brodé</a>
          <Lien className="lien" href="/brode">Tous les brodés</Lien>
        </div>
      </div>
    </section>
  );
}
