"use client";
import { useEffect, useState } from "react";
import { brodes, site, wa } from "@/site.config";

// Une pastille par couleur : la liste complète des brodés serait trop longue ici.
const couleurs = [...new Map([...brodes].reverse().map((b) => [b.couleur, b.mini]))].reverse();

/** La cliente prépare sa demande, WhatsApp s'ouvre avec le message écrit. */
export default function Demande() {
  const [occasion, setOccasion] = useState(site.couture.occasions[0].nom);
  const [brode, setBrode] = useState("");
  const [date, setDate] = useState("");
  const [jourMin, setJourMin] = useState("");
  useEffect(() => setJourMin(new Date().toLocaleDateString("en-CA")), []);
  const [nom, setNom] = useState("");
  const jour = date && new Date(date + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  const message = `Bonjour MB Couture${nom ? `, je suis ${nom}` : ""}. J’aimerais une tenue sur mesure. Occasion : ${occasion.toLowerCase()}. Couleur : ${brode ? brode.toLowerCase() : "à choisir avec vous"}.${jour ? ` Date : ${jour}.` : ""}`;
  return (
    <section className="demande" data-sans-wa>
      <h2>Préparez votre demande</h2>
      <form onSubmit={(e) => { e.preventDefault(); open(wa(message), "_blank", "noopener"); }}>
        <fieldset>
          <legend>Pour quelle occasion ?</legend>
          {site.couture.occasions.map((o) => (
            <label key={o.nom} className="choix"><input type="radio" name="occasion" checked={occasion === o.nom} onChange={() => setOccasion(o.nom)} /><span>{o.nom}</span></label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Dans quelle couleur ?</legend>
          <label className="choix"><input type="radio" name="brode" checked={!brode} onChange={() => setBrode("")} /><span>Je ne sais pas encore</span></label>
          {couleurs.map(([c, mini]) => (
            <label key={c} className="choix"><input type="radio" name="brode" checked={brode === c} onChange={() => setBrode(c)} /><span><i style={{ backgroundImage: `url(${mini})` }} />{c}</span></label>
          ))}
        </fieldset>
        <div className="champs">
          <label>Pour quelle date ?<input type="date" min={jourMin} value={date} onChange={(e) => setDate(e.target.value)} /></label>
          <label>Votre nom<input type="text" value={nom} autoComplete="given-name" onChange={(e) => setNom(e.target.value)} /></label>
        </div>
        <div className="apercu-msg">
          <p aria-live="polite">{message}</p>
          <button className="bouton">Envoyer sur WhatsApp</button>
        </div>
      </form>
    </section>
  );
}
