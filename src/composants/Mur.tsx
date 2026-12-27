"use client";
import { useRef, useState } from "react";
import { site } from "@/site.config";

/** Le mur des clientes. On touche une photo pour la voir en grand. */
export default function Mur({ max }: { max?: number }) {
  const liste = max ? site.clientes.slice(0, max) : site.clientes;
  const boite = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const pas = (d: number) => setI((x) => (x + d + liste.length) % liste.length);
  return (
    <>
      <div className={"mur" + (max ? " court" : "")}>
        {liste.map((c, k) => (
          <button key={c.image} onClick={() => { setI(k); boite.current?.showModal(); }} aria-label={`Agrandir la photo ${k + 1}`}>
            <img src={c.image} alt={c.nom ? `${c.nom}, cliente MB` : "Cliente en tenue MB"} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={boite} className="visionneuse" aria-label="Photo en grand" data-lenis-prevent onClick={(e) => e.target === boite.current && boite.current?.close()} onKeyDown={(e) => { if (e.key === "ArrowRight") pas(1); if (e.key === "ArrowLeft") pas(-1); }}>
        {liste[i] && <img src={liste[i].image} alt={liste[i].nom || "Cliente en tenue MB"} />}
        <div>
          <button onClick={() => pas(-1)}>Précédente</button>
          <button onClick={() => boite.current?.close()}>Fermer</button>
          <button onClick={() => pas(1)}>Suivante</button>
        </div>
      </dialog>
    </>
  );
}
