"use client";
import { useEffect, useRef, useState } from "react";
import { site, wa } from "@/site.config";
import { FIL, RUBAN } from "@/lib/logo";
import { jouer } from "@/lib/video";
import { Lien } from "./Cadre";

// Si la personne coupe le son, on s'en souvient quand elle revient sur l'accueil.
let sonRefuse = false;

const VISIBLES = 4; // volets côte à côte sur grand écran

/** L'accroche : on arrive directement sur les vidéos, qui s'ouvrent comme des pans de tissu.
    Le son part tout de suite si le navigateur l'autorise, sinon au premier toucher. */
export default function Ouverture() {
  const [actif, setActif] = useState(0);
  const [son, setSon] = useState(false);
  const veutSon = useRef(!sonRefuse);
  const courant = useRef(0);
  courant.current = actif;
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const section = useRef<HTMLElement>(null);
  const visible = useRef(true);
  const musique = useRef<HTMLAudioElement>(null);
  const [debut, setDebut] = useState(0); // le premier volet montré
  const [suite, setSuite] = useState(-1); // la vidéo suivante, chargée un peu avant son tour
  const n = site.ouverture.length;

  const lancer = (i: number) => {
    const v = films.current[i];
    if (!v) return;
    v.currentTime = 0;
    const avecSon = veutSon.current && visible.current && site.ouverture[i].son;
    jouer(v, avecSon).then((ok) => { if (avecSon) setSon(ok); });
  };

  // La musique joue sous toutes les vidéos qui n'ont pas leur propre son.
  const accorder = () => {
    const m = musique.current;
    if (!m) return;
    const propre = site.ouverture[courant.current].son;
    if (propre) m.currentTime = 0;
    if (sonActif.current && visible.current && !document.hidden && !propre) m.play().catch((e) => { if (e.name === "NotAllowedError") setSon(false); });
    else m.pause();
  };
  // iPhone n'autorise un son que s'il est lancé pendant un toucher : on le lance donc une fois, encore silencieux.
  const debloquer = () => { musique.current?.play().then(accorder).catch(() => {}); };

  useEffect(() => {
    films.current.forEach((v, i) => { if (v && i !== actif) v.pause(); });
    lancer(actif);
    setDebut((d) => (actif < d || actif >= d + VISIBLES ? Math.min(actif, Math.max(0, n - VISIBLES)) : d));
    const s = setTimeout(() => setSuite((actif + 1) % n), 1800);
    // Secours : si une vidéo ne finit jamais, on passe quand même à la suivante.
    const t = setTimeout(() => setActif((a) => (a + 1) % n), 9000);
    return () => { clearTimeout(t); clearTimeout(s); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actif]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(accorder, [actif, son]);
  useEffect(() => {
    const m = musique.current;
    const onglet = () => {
      const v = films.current[courant.current];
      if (v && site.ouverture[courant.current].son) v.muted = document.hidden || !sonActif.current || !visible.current;
      accorder();
    };
    document.addEventListener("visibilitychange", onglet);
    return () => { document.removeEventListener("visibilitychange", onglet); m?.pause(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Le premier toucher, n'importe où sur l'ouverture, met le son.
  useEffect(() => {
    const types = ["click", "keydown"];
    const fin = () => types.forEach((t) => removeEventListener(t, toucher));
    const toucher = (e: Event) => {
      const cible = e.target as Element | null;
      if (!veutSon.current || cible?.closest?.(".son")) return fin(); // le bouton s'en occupe
      if (!visible.current || cible?.closest?.("a")) return;
      fin();
      debloquer();
      const v = films.current[0];
      if (courant.current === 0 && v) jouer(v, true).then(setSon);
      else { setSon(true); if (!cible?.closest?.("button")) setActif(0); }
    };
    types.forEach((t) => addEventListener(t, toucher));
    return fin;
  }, []);

  // Le son se tait quand on quitte l'ouverture, et revient avec elle.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      const v = films.current[courant.current];
      if (!e.isIntersecting) films.current.forEach((x) => x && (x.muted = true));
      else if (v && sonActif.current && site.ouverture[courant.current].son) v.muted = false;
      accorder();
    });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);
  const sonActif = useRef(false);
  sonActif.current = son;

  const basculer = () => {
    const suivant = !son;
    veutSon.current = suivant;
    sonRefuse = !suivant;
    setSon(suivant);
    if (suivant) debloquer();
    if (!suivant) films.current.forEach((v) => v && (v.muted = true));
    else if (actif !== 0) setActif(0);
    else lancer(0);
  };

  // Les images suivent légèrement la souris.
  const bouger = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const s = section.current!;
    s.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
    s.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
  };

  return (
    <>
      <section className="ouverture" ref={section} onPointerMove={bouger}>
        <div className="volets">
          {site.ouverture.map((o, i) => (
            <button key={o.video} className={"volet" + (i === actif ? " actif" : "") + (i < debut || i >= debut + VISIBLES ? " cache" : "")} style={{ "--i": i } as React.CSSProperties} onClick={() => setActif(i)} onPointerMove={(e) => { if (e.pointerType === "mouse" && i !== actif && (e.movementX || e.movementY)) setActif(i); }} aria-label={`Voir la tenue ${o.nom}`} aria-pressed={i === actif}>
              <video ref={(v) => { films.current[i] = v; }} src={o.video} poster={i < debut + VISIBLES || i === suite ? o.image : undefined} muted playsInline preload={i === 0 || i === actif || i === suite ? "auto" : "none"} onTimeUpdate={(e) => e.currentTarget.parentElement!.style.setProperty("--t", String(e.currentTarget.currentTime / (e.currentTarget.duration || 1)))} onEnded={() => i === actif && setActif((i + 1) % n)} style={{ objectPosition: o.cadre }} />
              <span>{o.nom}</span>
              <i className="avance" />
            </button>
          ))}
        </div>
        <audio ref={musique} src={site.musique} preload={suite < 0 ? "none" : "auto"} loop />
        <svg className="ouverture-ruban" viewBox="100 520 980 380" aria-hidden="true">
          <defs>
            <mask id="m-ouv" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
              <path d={FIL} pathLength={1} stroke="#fff" strokeWidth={130} fill="none" />
            </mask>
          </defs>
          <path d={RUBAN} fill="url(#or-fixe)" mask="url(#m-ouv)" />
        </svg>
        <button className="son" onClick={basculer} aria-pressed={son}><i className={"ondes" + (son ? " jouent" : "")} aria-hidden="true"><b /><b /><b /><b /></i>{son ? "Couper le son" : "Mettre le son"}</button>
        <div className="ouverture-texte">
          <h1>
            {site.slogan.map((l) => (
              <span key={l} className="ligne"><span>{l}</span></span>
            ))}
          </h1>
          <p>{site.accroche}</p>
          <div className="actions">
            <a className="bouton" href={wa(site.messages.general)} target="_blank" rel="noopener">Écrire sur WhatsApp</a>
            <Lien className="lien" href="/brode">Voir les brodés</Lien>
          </div>
        </div>
      </section>
    </>
  );
}
