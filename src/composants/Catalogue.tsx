"use client";
import { useMemo, useRef, useState } from "react";
import { brodes, site, wa, type Brode } from "@/site.config";

/** Tous les brodés, avec filtre par couleur et fiche à la loupe. */
export default function Catalogue() {
  const [couleur, setCouleur] = useState("");
  const [fiche, setFiche] = useState<Brode>(brodes[0]);
  const boite = useRef<HTMLDialogElement>(null);
  const couleurs = useMemo(() => [...new Map(brodes.map((x) => [x.couleur, x.teinte]))], []);
  const liste = brodes.filter((x) => !couleur || x.couleur === couleur);
  return (
    <>
      <div className="filtre" role="group" aria-label="Filtrer par couleur">
        <button aria-pressed={!couleur} onClick={() => setCouleur("")}>Tous</button>
        {couleurs.map(([nom, t]) => (
          <button key={nom} aria-pressed={couleur === nom} onClick={() => setCouleur(nom)}><i style={{ background: t }} />{nom}</button>
        ))}
      </div>
      <div className="catalogue">
        {liste.map((x) => (
          <button key={x.image} className="coupon" onClick={() => { setFiche(x); boite.current?.showModal(); }}>
            <span className="coupon-img"><img src={x.image} alt="" loading="lazy" />{x.porte && <img className="porte" src={x.porte} alt="" loading="lazy" />}</span>
            <span className="coupon-nom">{x.nom}</span>
            <span className="coupon-marque">{[x.marque, x.type].filter(Boolean).join(", ")}</span>
          </button>
        ))}
      </div>
      <dialog ref={boite} className="fiche" aria-label={`Brodé ${fiche.nom}`} data-lenis-prevent onClick={(e) => e.target === boite.current && boite.current?.close()}>
        <Loupe image={fiche.image} nom={fiche.nom} />
        <div className="fiche-texte">
          <button className="fermer" onClick={() => boite.current?.close()}>Fermer</button>
          <h2>{fiche.nom}</h2>
          <p>{[fiche.marque && `Marque ${fiche.marque}`, fiche.type].filter(Boolean).join(", ")}</p>
          {fiche.porte && <figure><img src={fiche.porte} alt={`${fiche.nom}, porté`} /><figcaption>Le même, porté</figcaption></figure>}
          <a className="bouton" href={wa(site.messages.brode(fiche.nom))} target="_blank" rel="noopener">Je veux ce brodé</a>
          <a className="lien" href={wa(site.messages.coudre(fiche.nom))} target="_blank" rel="noopener">Le faire coudre</a>
        </div>
      </dialog>
    </>
  );
}

function Loupe({ image, nom }: { image: string; nom: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const bouge = (e: React.PointerEvent) => {
    const el = ref.current!, r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
    el.style.setProperty("--lx", x + "%");
    el.style.setProperty("--ly", y + "%");
    el.classList.add("active");
  };
  return (
    <div ref={ref} className="loupe" onPointerMove={bouge} onPointerDown={bouge} onPointerLeave={() => ref.current?.classList.remove("active")}>
      <img src={image} alt={`Brodé ${nom} en gros plan`} />
      <div style={{ backgroundImage: `url(${image})` }} />
      <p>Passez le doigt pour agrandir</p>
    </div>
  );
}
