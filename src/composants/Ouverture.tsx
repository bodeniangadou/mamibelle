"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { site, wa } from "@/site.config";
import { FIL, RUBAN } from "@/lib/logo";
import { jouer } from "@/lib/video";
import Intro from "./Intro";
import { Lien } from "./Cadre";

/** L'accroche : la vidéo rouge joue en premier, avec le son, puis les autres suivent. */
export default function Ouverture() {
  const [actif, setActif] = useState(0);
  const [son, setSon] = useState(false);
  const [entree, setEntree] = useState(false);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const n = site.ouverture.length;

  // Appelé pendant le toucher sur « Entrer » : la vidéo a le droit de démarrer avec le son.
  const entrer = useCallback((avecSon: boolean) => {
    setSon(avecSon);
    setEntree(true);
    const v = films.current[0];
    if (v) { v.currentTime = 0; jouer(v, avecSon && site.ouverture[0].son); }
    // On réveille aussi les autres, pour qu'elles ne restent pas figées plus tard.
    films.current.slice(1).forEach((x) => { if (x) { jouer(x); setTimeout(() => x.pause(), 60); } });
  }, []);

  const premier = useRef(true);
  useEffect(() => {
    if (!entree) return;
    if (premier.current) premier.current = false;
    else films.current.forEach((v, i) => {
      if (!v) return;
      if (i === actif) { v.currentTime = 0; jouer(v, son && site.ouverture[i].son); }
      else v.pause();
    });
    // Secours : si une vidéo ne finit jamais, on passe quand même à la suivante.
    const t = setTimeout(() => setActif((a) => (a + 1) % n), 9000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actif, entree]);

  // Pas de son quand on a quitté l'ouverture.
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) films.current.forEach((v) => v && (v.muted = true)); });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  const basculer = () => {
    const suivant = !son;
    setSon(suivant);
    if (suivant) {
      const v = films.current[0];
      if (actif !== 0) setActif(0);
      else if (v) { v.currentTime = 0; jouer(v, true); }
    } else films.current.forEach((v) => v && (v.muted = true));
  };

  return (
    <>
      <Intro entrer={entrer} />
      <section className="ouverture" ref={section}>
        <div className="volets">
          {site.ouverture.map((o, i) => (
            <button key={o.video} className={"volet" + (i === actif ? " actif" : "")} onClick={() => setActif(i)} aria-label={`Voir la tenue ${o.nom}`} aria-pressed={i === actif}>
              <video ref={(v) => { films.current[i] = v; }} src={o.video} poster={o.image} muted playsInline preload="auto" onEnded={() => i === actif && setActif((i + 1) % n)} style={{ objectPosition: o.cadre }} />
              <span>{o.nom}</span>
            </button>
          ))}
        </div>
        <svg className="ouverture-ruban" viewBox="100 520 980 380" aria-hidden="true">
          <defs>
            <mask id="m-ouv" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
              <path d={FIL} pathLength={1} stroke="#fff" strokeWidth={130} fill="none" />
            </mask>
          </defs>
          <path d={RUBAN} fill="url(#or-fixe)" mask="url(#m-ouv)" />
        </svg>
        <button className="son" onClick={basculer} aria-pressed={son}>{son ? "Couper le son" : "Mettre le son"}</button>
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
