"use client";
import { useEffect, useRef } from "react";
import { site } from "@/site.config";
import Film from "./Film";

/** Le défilé : on fait glisser les tenues. */
export default function Defile() {
  const piste = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const p = piste.current!;
    let x = 0, s = 0, tient = false;
    const a = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; tient = true; x = e.clientX; s = p.scrollLeft; p.classList.add("tient"); };
    const b = (e: PointerEvent) => { if (tient) p.scrollLeft = s - (e.clientX - x); };
    const f = () => { tient = false; p.classList.remove("tient"); };
    p.addEventListener("pointerdown", a);
    addEventListener("pointermove", b);
    addEventListener("pointerup", f);
    return () => { p.removeEventListener("pointerdown", a); removeEventListener("pointermove", b); removeEventListener("pointerup", f); };
  }, []);
  return (
    <div className="defile" ref={piste} tabIndex={0} role="group" aria-label="Défilé des tenues, à faire glisser">
      {site.couture.tenues.map((d) => (
        <figure key={d.image}>
          {d.video ? <Film video={d.video} image={d.image} nom={`Tenue ${d.nom}`} /> : <img src={d.image} alt={`Tenue ${d.nom}`} loading="lazy" draggable={false} />}
          <figcaption>{d.nom}</figcaption>
        </figure>
      ))}
    </div>
  );
}
