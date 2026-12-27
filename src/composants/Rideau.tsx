"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Le brodé remplit l'écran, s'ouvre comme un rideau, et la tenue apparaît. */
export default function Rideau() {
  const s = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const cx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: s.current, start: "top top", end: "bottom bottom", scrub: 0.6 } })
        .to(".rideau-1", { opacity: 0, y: -50, duration: 0.14 }, 0.12)
        .to(".pan", { scaleX: () => (innerWidth > innerHeight ? 0.2 : 0.07), duration: 0.6, ease: "power2.inOut" }, 0.2)
        .fromTo(".pan i", { opacity: 0.35 }, { opacity: 1, duration: 0.6 }, 0.2)
        .fromTo(".rideau-cadre img", { scale: 1.35 }, { scale: 1, duration: 0.65, ease: "power1.out" }, 0.2)
        .fromTo(".rideau-2", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.14 }, 0.68)
        .to({}, { duration: 0.12 }, 0.88);
    }, s);
    return () => cx.revert();
  }, []);
  return (
    <section className="rideau" ref={s} aria-label="Du brodé à la tenue">
      <div className="rideau-scene">
        <div className="rideau-cadre">
          <img src="/medias/accueil/tenue.jpg" alt="Tenue sur mesure en brodé turquoise, avec foulard assorti" />
        </div>
        <div className="pan gauche"><i /></div>
        <div className="pan droit"><i /></div>
        <h2 className="rideau-1">D’abord, le brodé.</h2>
        <div className="rideau-2">
          <h2>Puis, la tenue.</h2>
          <p>Le même tissu, cousu à vos mesures par MB Couture.</p>
        </div>
      </div>
    </section>
  );
}
