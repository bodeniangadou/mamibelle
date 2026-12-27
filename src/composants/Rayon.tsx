"use client";
import { useEffect, useRef, useState } from "react";
import { brodes, site, wa } from "@/site.config";
import { Lien } from "./Cadre";
import type { Scene } from "@/lib/brodes3d";

/** Le rayon : des brodés suspendus qui bougent avec la souris ou le doigt. */
const rang = brodes.slice(0, 5); // les 5 premiers brodés de site.config.ts

export default function Rayon() {
  const [actif, setActif] = useState(2);
  const [secours, setSecours] = useState(false);
  const toile = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const v = rang[actif];

  useEffect(() => {
    let mort = false;
    const obs = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        try {
          const { creerBrodes } = await import("@/lib/brodes3d");
          if (mort) return;
          scene.current = creerBrodes(toile.current!, rang.map((x) => x.image), setActif);
          scene.current.choisir(2);
        } catch {
          setSecours(true);
        }
      },
      { rootMargin: "600px" }
    );
    obs.observe(toile.current!);
    return () => {
      mort = true;
      obs.disconnect();
      scene.current?.detruire();
    };
  }, []);

  const choisir = (i: number) => {
    setActif(i);
    scene.current?.choisir(i);
  };

  return (
    <section className="rayon">
      <div className="rayon-tete">
        <h2>MB Brodé</h2>
        <p>Des brodés de luxe HKG. Passez la main dessus, choisissez le vôtre.</p>
      </div>
      <div className="rayon-scene">
        <canvas ref={toile} aria-hidden="true" hidden={secours} />
        {secours && <img src={v.image} alt={`Brodé ${v.nom}`} />}
      </div>
      <div className="rayon-pied">
        <div className="teintes" role="group" aria-label="Choisir un brodé">
          {rang.map((x, i) => (
            <button key={x.nom} aria-pressed={i === actif} aria-label={`Brodé ${x.nom}`} onClick={() => choisir(i)}>
              <span style={{ background: x.teinte }} />
            </button>
          ))}
        </div>
        <p className="brode-nom" aria-live="polite">{v.nom}</p>
        <div className="actions">
          <a className="bouton" href={wa(site.messages.brode(v.nom))} target="_blank" rel="noopener">Je veux ce brodé</a>
          <Lien className="lien" href="/brode">Tous les brodés</Lien>
        </div>
      </div>
    </section>
  );
}
