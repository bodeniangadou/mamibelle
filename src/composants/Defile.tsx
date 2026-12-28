"use client";
import { useEffect, useRef } from "react";
import { site } from "@/site.config";
import { tailles } from "@/lib/photo";
import Film from "./Film";

/** Le défilé : les tenues passent toutes seules, en boucle. On peut aussi les faire glisser. */
export default function Defile() {
  const piste = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const p = piste.current!;
    const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0, s = 0, tient = false, reprise = 0, pos = p.scrollLeft, visible = false, id = 0, avant = 0;
    const a = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; tient = true; x = e.clientX; s = p.scrollLeft; p.classList.add("tient"); };
    const b = (e: PointerEvent) => { if (tient) p.scrollLeft = s - (e.clientX - x); };
    const f = () => { if (tient) reprise = performance.now() + 1200; tient = false; p.classList.remove("tient"); };
    const main = () => { reprise = performance.now() + 2500; };
    const image = (t: number) => {
      id = requestAnimationFrame(image);
      const dt = Math.min(50, t - avant); avant = t;
      if (!visible) return;
      const tour = (p.children[site.couture.tenues.length] as HTMLElement).offsetLeft - (p.children[0] as HTMLElement).offsetLeft;
      if (tient || calme || t < reprise) pos = p.scrollLeft;
      else pos += dt * 0.045;
      if (pos >= tour && !tient) pos -= tour;
      if (Math.abs(pos - p.scrollLeft) > 0.4) p.scrollLeft = pos;
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(p);
    p.addEventListener("pointerdown", a);
    for (const t of ["touchstart", "touchmove", "wheel", "keydown"]) p.addEventListener(t, main, { passive: true });
    addEventListener("pointermove", b);
    addEventListener("pointerup", f);
    id = requestAnimationFrame(image);
    return () => {
      cancelAnimationFrame(id); io.disconnect();
      p.removeEventListener("pointerdown", a);
      for (const t of ["touchstart", "touchmove", "wheel", "keydown"]) p.removeEventListener(t, main);
      removeEventListener("pointermove", b); removeEventListener("pointerup", f);
    };
  }, []);
  return (
    <div className="defile" ref={piste} tabIndex={0} role="group" aria-label="Défilé des tenues">
      {[0, 1].flatMap((copie) => site.couture.tenues.map((d) => (
        <figure key={copie + d.image} aria-hidden={copie ? true : undefined}>
          {d.video ? <Film video={d.video} image={d.image} nom={`Tenue ${d.nom}`} /> : <img {...tailles(d.image, "(max-width: 860px) 70vw, 27vw")} src={d.image} alt={copie ? "" : `Tenue ${d.nom}`} loading="lazy" draggable={false} />}
          <figcaption>{d.nom}</figcaption>
        </figure>
      )))}
    </div>
  );
}
