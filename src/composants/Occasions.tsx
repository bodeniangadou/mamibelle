"use client";
import { useEffect, useState } from "react";
import { site } from "@/site.config";

export default function Occasions() {
  const [i, setI] = useState(0);
  const o = site.couture.occasions;
  // Les occasions passent toutes seules.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((x) => (x + 1) % o.length), 4500);
    return () => clearTimeout(t);
  }, [i, o.length]);
  return (
    <section className="occasions">
      <div className="occasions-images">
        {o.map((x, k) => <img key={x.nom} src={x.image} alt="" className={k === i ? "la" : ""} />)}
      </div>
      <div className="occasions-liste">
        {o.map((x, k) => (
          <div key={x.nom} className={k === i ? "la" : ""}>
            <button onClick={() => setI(k)} onMouseEnter={() => setI(k)} aria-expanded={k === i}>{x.nom}</button>
            <div><p>{x.texte}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
