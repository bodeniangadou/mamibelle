"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/site.config";
import { tailles } from "@/lib/photo";
import Visionneuse from "./Visionneuse";

/** Le mur vivant : toutes les clientes montent et descendent toutes seules, en boucle.
    Au clavier, on passe par la galerie complète. */
export default function Mur() {
  const mur = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(5);
  const [proche, setProche] = useState(false);
  const [visible, setVisible] = useState(false);
  const [i, setI] = useState<number | null>(null);

  useEffect(() => {
    const compte = () => setN(innerWidth <= 600 ? 2 : innerWidth <= 1000 ? 3 : 5);
    compte();
    addEventListener("resize", compte);
    const a = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setProche(true); a.disconnect(); } }, { rootMargin: "900px 0px" });
    const b = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    a.observe(mur.current!); b.observe(mur.current!);
    return () => { removeEventListener("resize", compte); a.disconnect(); b.disconnect(); };
  }, []);

  const photos = site.clientes.map((c, k) => ({ ...c, k }));
  return (
    <>
      <div ref={mur} className={"mur" + (visible && i === null ? " bouge" : "")} role="group" aria-label="Photos des clientes">
        {Array.from({ length: n }, (_, col) => {
          const colonne = photos.filter((p) => p.k % n === col);
          return (
            <div key={`${n}-${col}`} style={{ animationDuration: `${colonne.length * (10 + (col % 3))}s` }}>
              {[0, 1].flatMap((copie) => colonne.map((p) => (
                <button key={`${copie}-${p.k}`} tabIndex={-1} aria-hidden={copie ? true : undefined} aria-label={`Agrandir la photo ${p.k + 1}`} onClick={() => setI(p.k)}>
                  {proche && <img {...tailles(p.image, "(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 20vw")} src={p.image} alt="" decoding="async" />}
                </button>
              )))}
            </div>
          );
        })}
      </div>
      <Visionneuse liste={site.clientes} i={i} setI={setI} />
    </>
  );
}
