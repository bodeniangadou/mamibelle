import { site } from "@/site.config";
import Provisoire from "./Provisoire";

export default function Trophee() {
  const t = site.trophee;
  if (!t.nom) return null;
  return (
    <section className="trophee">
      {t.image && <img src={t.image} alt={`Trophée : ${t.nom}`} loading="lazy" />}
      <div>
        <h2>{t.nom}</h2>
        {t.annee && <p>{t.annee}</p>}
        <Provisoire texte="À compléter" />
      </div>
    </section>
  );
}
