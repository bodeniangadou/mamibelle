"use client";
import { useEffect, useRef, useState } from "react";
import { site, wa } from "@/site.config";
import { FIL, RUBAN } from "@/lib/logo";
import { jouer } from "@/lib/video";
import Autriche from "./Autriche";
import { Lien } from "./Cadre";

// Si la personne coupe le son, on s'en souvient quand elle revient sur l'accueil.
let sonRefuse = false;

/** L'accroche : on arrive directement sur les vidéos, qui s'ouvrent comme des pans de tissu.
    Le son part tout de suite si le navigateur l'autorise, sinon au premier toucher. */
export default function Ouverture() {
  const [actif, setActif] = useState(0);
  const [son, setSon] = useState(false);
  const [charge, setCharge] = useState(false); // les autres vidéos partent dès que la première est prête
  const [vu, setVu] = useState(true);
  const [relance, setRelance] = useState(0);
  const veutSon = useRef(!sonRefuse);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const audio = useRef<HTMLAudioElement>(null);
  const section = useRef<HTMLElement>(null);
  const x0 = useRef<number | null>(null);
  const glisse = useRef(false);
  const n = site.ouverture.length;
  // Toujours à jour, pour les écouteurs posés une seule fois
  const etat = useRef({ actif, son, vu });
  etat.current = { actif, son, vu };

  // Un seul lecteur pour tous les sons : deux sons ne peuvent jamais se mélanger.
  const accorder = (debut = false) => {
    const a = audio.current, e = etat.current;
    if (!a) return;
    if (!e.son || !e.vu || document.hidden) { a.pause(); return; }
    if (debut || a.paused) a.currentTime = site.ouverture[e.actif].debut;
    a.play().catch((x) => { if (x.name === "NotAllowedError") setSon(false); });
  };
  const aller = (i: number) => {
    if (i === etat.current.actif) return;
    etat.current.actif = i;
    setActif(i);
    accorder(true); // tout de suite, pendant le toucher : iPhone l'exige
  };
  const suivante = () => aller((etat.current.actif + 1) % n);
  const allumer = () => {
    etat.current.son = true;
    setSon(true);
    accorder(true);
    setRelance((x) => x + 1);
  };
  const basculer = () => {
    veutSon.current = !son;
    sonRefuse = son;
    if (son) setSon(false); else allumer();
  };

  // Toutes les vidéos bougent en même temps ; celle du moment est en grand et repart du début.
  useEffect(() => {
    if (!vu) { films.current.forEach((v) => v?.pause()); return; }
    films.current.forEach((v, i) => { if (v && (i === actif || charge)) jouer(v); });
  }, [actif, charge, vu]);
  useEffect(() => { const v = films.current[actif]; if (v) v.currentTime = 0; }, [actif]);
  useEffect(() => {
    const t = setTimeout(() => setCharge(true), 2500);
    return () => clearTimeout(t);
  }, []);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => accorder(), [son, vu]);

  // Avec le son, on passe à la suivante quand le sien est fini, jamais avant. Sans le son, un peu plus vite.
  useEffect(() => {
    if (!vu) return;
    const t = setTimeout(suivante, son ? site.ouverture[actif].duree * 1000 + 2500 : 5500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actif, vu, son, relance]);
  const avance = () => {
    const a = audio.current!, o = site.ouverture[etat.current.actif];
    if (!a.paused && a.currentTime >= o.debut + o.duree) suivante();
  };

  useEffect(() => {
    const a = audio.current!;
    if (veutSon.current) a.play().then(() => setSon(true)).catch(() => {});
    // Dès que l'accroche n'est plus la section principale à l'écran, tout s'arrête : le son et les vidéos.
    const io = new IntersectionObserver(([e]) => {
      const oui = e.intersectionRatio > 0.45;
      etat.current.vu = oui;
      setVu(oui);
      if (!oui || etat.current.son) accorder();
    }, { threshold: [0, 0.45, 0.5] });
    io.observe(section.current!);
    const onglet = () => accorder();
    document.addEventListener("visibilitychange", onglet);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", onglet); a.pause(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Le premier toucher, n'importe où sur l'ouverture, met le son.
  useEffect(() => {
    const types = ["click", "keydown"];
    const fin = () => types.forEach((t) => removeEventListener(t, toucher));
    const toucher = (e: Event) => {
      const cible = e.target as Element | null;
      if (!veutSon.current || etat.current.son || cible?.closest?.(".son")) return fin(); // le bouton s'en occupe
      if (!etat.current.vu || cible?.closest?.("a, .entete")) return;
      fin();
      allumer();
    };
    types.forEach((t) => addEventListener(t, toucher));
    return fin;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // La place sur le manège : 0 devant, -1 et 1 sur les côtés, -2 et 2 derrière.
  const place = (i: number) => ((i - actif + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);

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
        <div className="volets"
          onPointerDown={(e) => { x0.current = e.clientX; glisse.current = false; }}
          onPointerUp={(e) => { const d = e.clientX - (x0.current ?? e.clientX); x0.current = null; if (Math.abs(d) > 40) { glisse.current = true; aller((actif - Math.sign(d) + n) % n); } }}>
          {site.ouverture.map((o, i) => (
            <button key={o.video} className={"volet" + (i === actif ? " actif" : "")} data-d={Math.abs(place(i))} style={{ "--i": i, "--cote": Math.sign(place(i)) } as React.CSSProperties} onClick={() => { if (!glisse.current) aller(i); }} aria-label={`Voir la tenue ${o.nom}`} aria-pressed={i === actif}>
              <video ref={(v) => { films.current[i] = v; }} src={o.video} poster={o.image} muted playsInline loop preload={i === 0 || charge ? "auto" : "none"} onCanPlayThrough={i ? undefined : () => setCharge(true)} onTimeUpdate={(e) => e.currentTarget.parentElement!.style.setProperty("--t", String(e.currentTarget.currentTime / (e.currentTarget.duration || 1)))} style={{ objectPosition: o.cadre }} />
              <span>{o.nom}<Autriche /></span>
              <i className="avance" />
            </button>
          ))}
        </div>
        <audio ref={audio} src={site.sons} preload="auto" onTimeUpdate={avance} />
        <svg className="ouverture-ruban" viewBox="100 520 980 380" aria-hidden="true">
          <defs>
            <mask id="m-ouv" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
              <path d={FIL} pathLength={1} stroke="#fff" strokeWidth={130} fill="none" />
            </mask>
          </defs>
          <path d={RUBAN} fill="url(#or-fixe)" mask="url(#m-ouv)" />
        </svg>
        <button className={"son" + (son ? "" : " coupe")} onClick={basculer} aria-pressed={son}><i className={"ondes" + (son ? " jouent" : "")} aria-hidden="true"><b /><b /><b /><b /></i>{son ? "Couper le son" : "Mettre le son"}</button>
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
