"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Entete from "./Entete";
import Pied from "./Pied";
import Logo from "./Logo";
import Ourlet from "./Ourlet";

const teintes: Record<string, string> = {
  "/": "#0b0a09", "/brode": "#12999a", "/couture": "#a5161f", "/wousoulan": "#0b0a09",
  "/clientes": "#8a4a22", "/mamibelle": "#163328", "/contact": "#0b0a09", "/disponible": "#163328",
};

const Aller = createContext<(href: string) => void>(() => {});

/** Un lien vers une autre page : un pan de brodé tombe, puis se relève. */
export function Lien({ href, children, onClick, ...reste }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const aller = useContext(Aller);
  return (
    <a href={href} {...reste} onClick={(e) => {
      onClick?.(e);
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      aller(href);
    }}>{children}</a>
  );
}

export default function Cadre({ children }: { children: React.ReactNode }) {
  const chemin = usePathname();
  const routeur = useRouter();
  const pan = useRef<HTMLDivElement>(null);
  const lenis = useRef<Lenis | null>(null);
  const enRoute = useRef(false);
  const [teinte, setTeinte] = useState("#0b0a09");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = (lenis.current = new Lenis({ lerp: 0.09 }));
    l.on("scroll", ScrollTrigger.update);
    const pas = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(pas);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(pas); l.destroy(); };
  }, []);

  const haut = () => {
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    scrollTo(0, 0);
  };

  const aller = useCallback((href: string) => {
    if (enRoute.current) return;
    if (href === chemin) { lenis.current ? lenis.current.scrollTo(0) : scrollTo(0, 0); return; }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return routeur.push(href);
    enRoute.current = true;
    setTeinte(teintes[href] ?? "#0b0a09");
    routeur.prefetch(href);
    gsap.fromTo(pan.current, { yPercent: -100, y: -110, visibility: "visible" }, { yPercent: 0, y: 0, duration: 0.7, ease: "power3.inOut", onComplete: () => routeur.push(href) });
  }, [chemin, routeur]);

  useEffect(() => {
    haut();
    if (!enRoute.current) return;
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      gsap.to(pan.current, { yPercent: -100, y: -110, duration: 0.85, ease: "power3.inOut", onComplete: () => { gsap.set(pan.current, { visibility: "hidden" }); enRoute.current = false; } });
    }, 120);
    return () => clearTimeout(t);
  }, [chemin]);

  return (
    <Aller.Provider value={aller}>
      <Entete />
      <main key={chemin}>{children}</main>
      <Pied />
      <div ref={pan} className="passage" style={{ "--pan": teinte } as React.CSSProperties} aria-hidden="true">
        <Logo />
        <Ourlet id="feston-passage" />
      </div>
    </Aller.Provider>
  );
}
