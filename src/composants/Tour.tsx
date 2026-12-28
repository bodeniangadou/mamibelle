"use client";
import { useEffect, useRef } from "react";
import { site, wa } from "@/site.config";

/** La tenue à 360° : une vraie vidéo, image par image. Elle tourne toute seule, et on la tourne avec le doigt. */
export default function Tour() {
  const t = site.tour;
  const scene = useRef<HTMLDivElement>(null);
  const toile = useRef<HTMLCanvasElement>(null);
  const socle = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!t.images) return;
    const s = scene.current!, c = toile.current!, x = c.getContext("2d")!, n = t.images;
    const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images: HTMLImageElement[] = [];
    let pos = 0, elan = 0, tient = false, x0 = 0, reprise = 0, visible = false, id = 0, avant = 0, vue = -1, pretes = 0;

    const dessiner = () => {
      const i = ((Math.round(pos) % n) + n) % n;
      socle.current!.style.setProperty("--a", `${(pos / n) * -360}deg`);
      s.setAttribute("aria-valuenow", String(Math.round((i / n) * 360)));
      if (i === vue || !images[i]?.naturalWidth) return;
      vue = i;
      x.drawImage(images[i], 0, 0, c.width, c.height);
    };
    const image = (h: number) => {
      id = visible ? requestAnimationFrame(image) : 0;
      const dt = Math.min(50, h - avant); avant = h;
      if (pretes < n) return; // tout est chargé avant de tourner, pour ne jamais sauter
      if (!tient) {
        pos += elan * dt; elan *= Math.pow(0.995, dt);
        if (h > reprise && !calme) pos += dt * 0.016 * Math.min(1, (h - reprise) / 900);
      }
      dessiner();
    };
    const charger = () => {
      for (let i = 0; i < n; i++) {
        const im = new Image();
        im.onload = im.onerror = () => { pretes++; if (i === 0) dessiner(); if (pretes === n) s.classList.add("prete"); };
        im.src = t.dossier + `tour-${i + 1}.webp`;
        images[i] = im;
      }
    };
    const proche = new IntersectionObserver(([e]) => { if (e.isIntersecting) { charger(); proche.disconnect(); } }, { rootMargin: "900px 0px" });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !id) { avant = performance.now(); id = requestAnimationFrame(image); } });
    proche.observe(s); io.observe(s);

    const prendre = (e: PointerEvent) => { tient = true; x0 = e.clientX; elan = 0; s.setPointerCapture(e.pointerId); s.classList.add("tient"); };
    const tourner = (e: PointerEvent) => {
      if (!tient) return;
      const d = ((x0 - e.clientX) / Math.max(260, s.clientWidth)) * n;
      x0 = e.clientX; pos += d; elan = elan * 0.6 + (d / 16) * 0.4;
    };
    const lacher = () => { if (!tient) return; tient = false; elan = Math.max(-0.12, Math.min(0.12, elan)); reprise = performance.now() + 1600; s.classList.remove("tient"); };
    const clavier = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault(); pos += e.key === "ArrowLeft" ? -2 : 2; reprise = performance.now() + 2500;
    };
    s.addEventListener("pointerdown", prendre); s.addEventListener("pointermove", tourner);
    s.addEventListener("pointerup", lacher); s.addEventListener("pointercancel", lacher); s.addEventListener("keydown", clavier);
    return () => {
      cancelAnimationFrame(id); proche.disconnect(); io.disconnect();
      s.removeEventListener("pointerdown", prendre); s.removeEventListener("pointermove", tourner);
      s.removeEventListener("pointerup", lacher); s.removeEventListener("pointercancel", lacher); s.removeEventListener("keydown", clavier);
    };
  }, [t]);

  if (!t.images) return null;
  return (
    <section className="tour" data-sans-wa>
      <div className="tour-texte">
        <h2>{t.titre}</h2>
        <p>{t.texte}</p>
        <a className="bouton clair" href={wa(site.messages.tenue(t.nom))} target="_blank" rel="noopener">Je veux cette tenue</a>
      </div>
      <div className="tour-scene" ref={scene} tabIndex={0} role="slider" aria-label={`Tourner la tenue ${t.nom}`} aria-valuemin={0} aria-valuemax={360} aria-valuenow={0}>
        <svg ref={socle} className="tour-socle" viewBox="-100 -100 200 200" aria-hidden="true">
          <circle r="97" fill="none" stroke="#c9952f" strokeWidth="0.7" />
          <circle r="88" fill="none" stroke="#c9952f" strokeWidth="5" strokeDasharray="0.8 6.88" pathLength={552.96} />
          <circle r="79" fill="none" stroke="#c9952f" strokeWidth="0.4" />
        </svg>
        <canvas ref={toile} width={504} height={896} />
        <p className="tour-geste" aria-hidden="true"><i />Glissez pour la tourner</p>
      </div>
    </section>
  );
}
