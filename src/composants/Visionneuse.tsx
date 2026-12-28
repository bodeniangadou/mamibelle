"use client";
import { useEffect, useRef } from "react";
import { site, wa, type Cliente } from "@/site.config";

/** Une photo de cliente en grand, entière. Flèches, glissement du doigt, et « Je veux la même ». */
export default function Visionneuse({ liste, i, setI }: { liste: Cliente[]; i: number | null; setI: (i: number | null) => void }) {
  const boite = useRef<HTMLDialogElement>(null);
  const x = useRef(0);
  const c = i === null ? null : liste[i];
  useEffect(() => {
    const b = boite.current!;
    if (c && !b.open) b.showModal();
    if (!c && b.open) b.close();
  }, [c]);
  const pas = (d: number) => i !== null && setI((i + d + liste.length) % liste.length);
  const n = c ? site.clientes.indexOf(c) + 1 : 0;
  return (
    <dialog
      ref={boite} className="visionneuse" aria-label="Photo en grand" data-lenis-prevent
      onClose={() => setI(null)}
      onClick={(e) => e.target === boite.current && setI(null)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") pas(1); if (e.key === "ArrowLeft") pas(-1); }}
      onTouchStart={(e) => { x.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x.current; if (Math.abs(d) > 50) pas(d < 0 ? 1 : -1); }}
    >
      {c && (
        <>
          <img key={c.image} src={c.image} alt={c.nom || `Cliente en tenue MB, ${c.couleur.toLowerCase()}`} />
          <p aria-live="polite">{c.nom || `Photo ${n}`}</p>
          <a className="bouton" href={wa(site.messages.cliente(n, c.couleur))} target="_blank" rel="noopener">Je veux la même</a>
          <div>
            <button onClick={() => pas(-1)}>Précédente</button>
            <button onClick={() => setI(null)}>Fermer</button>
            <button onClick={() => pas(1)}>Suivante</button>
          </div>
        </>
      )}
    </dialog>
  );
}
