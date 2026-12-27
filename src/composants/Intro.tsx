"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Logo from "./Logo";

let dejaVue = false;

/** Le ruban se dessine, MB apparaît. On appuie sur « Entrer » : le brodé se lève
    et la vidéo part avec le son (les téléphones exigent ce toucher pour le son). */
export default function Intro({ entrer }: { entrer: (son: boolean) => void }) {
  const boite = useRef<HTMLDivElement>(null);
  const [fini, setFini] = useState(dejaVue);
  const parti = useRef(false);

  useEffect(() => {
    const racine = document.documentElement;
    if (dejaVue) { racine.classList.add("ouvert"); entrer(false); return; }
    const el = boite.current!;
    racine.classList.add("intro-en-cours");
    const rapide = matchMedia("(prefers-reduced-motion: reduce)").matches ? 20 : 1;
    const t = gsap.timeline()
      .fromTo(el.querySelector(".i-fil"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.15, ease: "power2.inOut" }, 0.15)
      .to(el.querySelector(".i-volet"), { attr: { x: 0 }, duration: 1.1, ease: "power2.inOut" }, 0.55)
      .fromTo(el.querySelector(".intro-choix"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 1.45)
      .timeScale(rapide);
    return () => { t.kill(); racine.classList.remove("intro-en-cours"); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ouvrir = (son: boolean) => {
    if (parti.current) return;
    parti.current = true;
    dejaVue = true;
    entrer(son);
    const racine = document.documentElement;
    racine.classList.add("ouvert");
    gsap.to(boite.current, { yPercent: -100, y: -110, duration: 1.2, ease: "power3.inOut", onComplete: () => { racine.classList.remove("intro-en-cours"); setFini(true); } });
  };

  if (fini) return null;
  return (
    <div ref={boite} className="intro">
      <div className="intro-centre">
        <Logo anime className="intro-logo" />
        <div className="intro-choix">
          <button className="bouton" onClick={() => ouvrir(true)}>Entrer</button>
          <button className="lien" onClick={() => ouvrir(false)}>Entrer sans le son</button>
        </div>
      </div>
      <Ourlet id="feston-intro" />
    </div>
  );
}

/** Bord festonné et ajouré, comme la lisière d'un brodé. */
export function Ourlet({ id }: { id: string }) {
  return (
    <svg className="ourlet" width="100%" height="110" aria-hidden="true">
      <defs>
        <pattern id={id} width="72" height="110" patternUnits="userSpaceOnUse">
          <path fillRule="evenodd" className="ourlet-fond" d="M0 0H72V58C72 84 56 98 36 98S0 84 0 58ZM36 60a9 13 0 1 0 .01 0ZM14 44a5 5 0 1 0 .01 0ZM58 44a5 5 0 1 0 .01 0ZM36 28a4 6 0 1 0 .01 0Z" />
          <path d="M0 58C0 84 16 98 36 98S72 84 72 58" fill="none" stroke="#C9952F" strokeWidth="2.5" />
          <path d="M36 60a9 13 0 1 0 .01 0ZM14 44a5 5 0 1 0 .01 0ZM58 44a5 5 0 1 0 .01 0ZM36 28a4 6 0 1 0 .01 0Z" fill="none" stroke="#C9952F" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect width="100%" height="110" fill={`url(#${id})`} />
    </svg>
  );
}
