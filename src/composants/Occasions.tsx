"use client";
import { useState } from "react";
import { site } from "@/site.config";

export default function Occasions() {
  const [i, setI] = useState(0);
  const o = site.couture.occasions;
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
