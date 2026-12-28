"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { site, teintes } from "@/site.config";
import { tailles } from "@/lib/photo";
import Visionneuse from "./Visionneuse";

/** Les photos montrées en grand. Avec 26 photos, la grille tombe juste, sans trou. */
const GRANDES = [0, 9, 18];

/** Toutes les clientes, avec filtre par couleur. Chaque photo se dévoile toute seule en arrivant à l'écran. */
export default function Galerie() {
  const [couleur, setCouleur] = useState("");
  const [i, setI] = useState<number | null>(null);
  const grille = useRef<HTMLDivElement>(null);
  const couleurs = useMemo(() => Object.keys(teintes).filter((t) => site.clientes.some((c) => c.couleur === t)), []);
  const liste = useMemo(() => site.clientes.filter((c) => !couleur || c.couleur === couleur), [couleur]);

  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { (e.target as HTMLElement).dataset.etat = "vue"; io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    for (const b of grille.current!.children as HTMLCollectionOf<HTMLElement>) {
      if (b.dataset.etat === "vue") continue;
      b.dataset.etat = "attend";
      io.observe(b);
    }
    return () => io.disconnect();
  }, [liste]);

  return (
    <>
      <div className="filtre" role="group" aria-label="Filtrer par couleur">
        <button aria-pressed={!couleur} onClick={() => setCouleur("")}>Toutes</button>
        {couleurs.map((t) => (
          <button key={t} aria-pressed={couleur === t} onClick={() => setCouleur(t)}><i style={{ background: teintes[t] }} />{t}</button>
        ))}
      </div>
      <div className={"galerie" + (couleur ? "" : " entiere")} ref={grille}>
        {liste.map((c, k) => (
          <button key={c.image} className={GRANDES.includes(k) ? "grande" : undefined} onClick={() => setI(k)} aria-label={`Agrandir la photo ${site.clientes.indexOf(c) + 1}, ${c.couleur.toLowerCase()}`}>
            <img {...tailles(c.image, GRANDES.includes(k) && !couleur ? "(max-width: 600px) 90vw, (max-width: 1000px) 50vw, 40vw" : "(max-width: 600px) 50vw, (max-width: 1000px) 25vw, 20vw")} src={c.image} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <Visionneuse liste={liste} i={i} setI={setI} />
    </>
  );
}
