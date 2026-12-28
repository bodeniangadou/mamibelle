"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/site.config";
import { FIL, RUBAN } from "@/lib/logo";

/** Le portrait de Mamibelle, avec le ruban doré qui se dessine. */
export default function Portrait({ titre: T = "h2", children }: { titre?: "h1" | "h2"; children?: React.ReactNode }) {
  const s = useRef<HTMLElement>(null);
  const { ceo } = site;
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const cx = gsap.context(() => {
      if (T === "h1") gsap.fromTo(".mb-fil", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, delay: 0.5, ease: "power2.inOut" });
      else gsap.fromTo(".mb-fil", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: s.current, start: "top 60%", end: "center 45%", scrub: 0.8 } });
    }, s);
    return () => cx.revert();
  }, [T]);
  return (
    <section className="mamibelle" ref={s}>
      <figure><img loading={T === "h1" ? "eager" : "lazy"} src={ceo.portrait} alt="Mamibelle en brodé vert turquoise, son sac assorti à la main" /></figure>
      <div className="mamibelle-texte">
        <T>{ceo.nom}</T>
        <p className="role">{ceo.role}</p>
        <p>{ceo.texte}</p>
        <blockquote>«&nbsp;{ceo.devise}&nbsp;»<cite>Sa devise</cite></blockquote>
        <a className="abonnes" href={site.reseaux[0].lien} target="_blank" rel="noopener"><strong>{ceo.abonnes}</strong> {ceo.abonnesTexte}</a>
        {children}
      </div>
      <svg className="mamibelle-ruban" viewBox="100 520 980 380" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <mask id="m-mb" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
            <path className="mb-fil" d={FIL} pathLength={1} strokeDasharray="1" stroke="#fff" strokeWidth={130} fill="none" />
          </mask>
        </defs>
        <path d={RUBAN} fill="url(#or-fixe)" mask="url(#m-mb)" />
      </svg>
    </section>
  );
}
