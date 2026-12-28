"use client";
import { useEffect, useRef, useState } from "react";
import { site, wa } from "@/site.config";
import { FIL, RUBAN } from "@/lib/logo";
import { jouer } from "@/lib/video";
import { place, podium, type Podium } from "@/lib/podium";
import { Lien } from "./Cadre";
import Autriche from "./Autriche";

// Si la personne coupe le son, on s'en souvient quand elle revient sur l'accueil.
let sonRefuse = false;

/** L'accroche : cinq dames en pied, sans cadre ni décor, qui bougent toutes ensemble.
    Celle de devant change toute seule, au toucher ou en glissant.
    Le son part tout de suite si le navigateur l'autorise, sinon au premier toucher. */
export default function Ouverture() {
  const { dames, film, filmMobile, image, sons } = site.ouverture;
  const n = dames.length;
  const [actif, setActif] = useState(0);
  const [son, setSon] = useState(false);
  const [vu, setVu] = useState(true);
  const [relance, setRelance] = useState(0);
  const [secours, setSecours] = useState(false);
  const [dim, setDim] = useState<[number, number] | null>(null);
  const section = useRef<HTMLElement>(null);
  const toile = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const scene = useRef<Podium | null>(null);
  const veutSon = useRef(!sonRefuse);
  const x0 = useRef<number | null>(null);
  const glisse = useRef(false);
  // Toujours à jour, pour les écouteurs posés une seule fois
  const etat = useRef({ actif, son, vu });
  etat.current = { actif, son, vu };

  // Un seul lecteur pour tous les sons : deux sons ne peuvent jamais se mélanger.
  const accorder = (debut = false) => {
    const a = audio.current, e = etat.current;
    if (!a) return;
    if (!e.son || !e.vu || document.hidden) { a.pause(); return; }
    if (debut || a.paused) a.currentTime = dames[e.actif].debut;
    a.play().catch((x) => { if (x.name === "NotAllowedError") setSon(false); });
  };
  // iPhone n'autorise un son que s'il est lancé pendant un toucher : on le lance donc ici.
  const debloquer = () => {
    etat.current.son = true;
    setSon(true);
    accorder(true);
    setRelance((x) => x + 1);
  };
  const montrer = (i: number) => {
    if (i === etat.current.actif) return;
    etat.current.actif = i;
    setActif(i);
    accorder(true); // tout de suite, pendant le toucher
  };
  const suivante = () => { if (x0.current === null) montrer((etat.current.actif + 1) % n); else setRelance((x) => x + 1); };

  useEffect(() => {
    const c = toile.current!, f = video.current!, im = new Image();
    im.src = image;
    f.src = innerWidth < 861 ? filmMobile : film;
    const p = podium(c, f, im, n);
    scene.current = p;
    if (!p) setSecours(true);
    const mesure = () => setDim([c.clientWidth, c.clientHeight]);
    const ro = new ResizeObserver(mesure);
    ro.observe(c);
    const a = audio.current!;
    if (veutSon.current) a.play().then(() => setSon(true)).catch(() => {});
    // Dès que l'accroche n'est plus la section principale à l'écran, tout s'arrête : son, vidéo et calcul
    const io = new IntersectionObserver(([e]) => { const oui = e.intersectionRatio > 0.45; etat.current.vu = oui; setVu(oui); if (etat.current.son) accorder(); }, { threshold: [0, 0.45, 0.5] });
    io.observe(section.current!);
    const onglet = () => accorder();
    document.addEventListener("visibilitychange", onglet);
    return () => { p?.stop(); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", onglet); a.pause(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scene.current?.marche(vu);
    if (vu) jouer(video.current!); else video.current!.pause();
  }, [vu]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { scene.current?.devant(actif); }, [actif]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => accorder(), [son, vu]);
  // Avec le son, on passe à la suivante quand le sien est fini, jamais avant. Sans le son, un peu plus vite.
  useEffect(() => {
    if (!vu) return;
    const t = setTimeout(suivante, son ? dames[actif].duree * 1000 + 2500 : 5200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actif, vu, son, relance]);
  const avance = () => { const a = audio.current!, d = dames[actif]; if (!a.paused && a.currentTime >= d.debut + d.duree) { if (x0.current === null) suivante(); else a.pause(); } };

  // Le premier toucher, n'importe où sur l'ouverture, met le son.
  useEffect(() => {
    const types = ["click", "keydown"];
    const fin = () => types.forEach((t) => removeEventListener(t, toucher));
    const toucher = (e: Event) => {
      const cible = e.target as Element | null;
      if (!veutSon.current || etat.current.son || cible?.closest?.(".son")) return fin(); // le bouton s'en occupe
      if (!etat.current.vu || cible?.closest?.("a, .entete")) return;
      fin();
      debloquer();
    };
    types.forEach((t) => addEventListener(t, toucher));
    return fin;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const basculer = () => {
    veutSon.current = !son;
    sonRefuse = son;
    if (son) setSon(false);
    else debloquer();
  };

  const rang = (i: number) => ((i - actif + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
  const zone = (i: number): React.CSSProperties | undefined => {
    if (!dim) return;
    const d = rang(i), p = place(d, ...dim), l = p.h * 0.42;
    return { left: p.x - l / 2, top: p.sol - p.h, width: l, height: p.h, zIndex: 3 - Math.abs(d) };
  };
  const lacher = (e: React.PointerEvent) => {
    if (x0.current === null) return;
    const d = e.clientX - x0.current;
    x0.current = null;
    scene.current?.lacher();
    if (e.type === "pointerup" && Math.abs(d) > 40) montrer((actif - Math.sign(d) + n) % n);
  };

  return (
    <section className="ouverture" ref={section}
      onPointerMove={(e) => { if (e.pointerType === "mouse") scene.current?.regard(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5); }}>
      <svg className="ouverture-ruban" viewBox="100 520 980 380" aria-hidden="true">
        <defs>
          <mask id="m-ouv" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
            <path d={FIL} pathLength={1} stroke="#fff" strokeWidth={130} fill="none" />
          </mask>
        </defs>
        <path d={RUBAN} fill="url(#or-fixe)" mask="url(#m-ouv)" />
      </svg>
      <div className="podium"
        onPointerDown={(e) => { x0.current = e.clientX; glisse.current = false; }}
        onPointerMove={(e) => { if (x0.current === null) return; const d = e.clientX - x0.current; if (Math.abs(d) > 8) { glisse.current = true; scene.current?.tirer(d); } }}
        onPointerUp={lacher} onPointerCancel={lacher} onPointerLeave={lacher}>
        <video ref={video} muted playsInline loop preload="auto" aria-hidden="true" tabIndex={-1} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {secours && <img src={site.ouverture.secours} alt="" />}
        <canvas ref={toile} aria-hidden="true" />
        {dames.map(({ nom }, i) => (
          <button key={nom} style={zone(i)} onClick={() => { if (!glisse.current) montrer(i); }} aria-label={`Voir la tenue ${nom}`} aria-pressed={i === actif} />
        ))}
        <p className="podium-nom" key={actif}>{dames[actif].nom}<Autriche /></p>
      </div>
      <audio ref={audio} src={sons} preload="auto" onTimeUpdate={avance} />
      <div className="ouverture-texte">
        <button className={"son" + (son ? "" : " coupe")} onClick={basculer} aria-pressed={son} aria-label={son ? "Couper le son" : "Mettre le son"}><i className={"ondes" + (son ? " jouent" : "")} aria-hidden="true"><b /><b /><b /><b /></i><b className="son-mot">{son ? "Couper le son" : "Mettre le son"}</b></button>
        <h1>
          {site.slogan.map((l) => (
            <span key={l} className="ligne"><span>{l} </span></span>
          ))}
        </h1>
        <div>
          <p>{site.accroche}</p>
          <div className="actions">
            <a className="bouton" href={wa(site.messages.general)} target="_blank" rel="noopener">Écrire sur WhatsApp</a>
            <Lien className="lien" href="/brode">Voir les brodés</Lien>
          </div>
        </div>
      </div>
    </section>
  );
}
