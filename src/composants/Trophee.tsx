"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/site.config";
import { tailles } from "@/lib/photo";

/** Le trophée : les deux photos se dévoilent toutes seules, et l'or passe sur le titre. */
export default function Trophee() {
  const t = site.trophee;
  const s = useRef<HTMLElement>(null);
  const [etat, setEtat] = useState(""); // sans JavaScript, tout reste visible
  useEffect(() => {
    if (!s.current) return;
    setEtat(" attend");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setEtat(" vue"); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(s.current);
    return () => io.disconnect();
  }, []);
  if (!t.nom) return null;
  return (
    <section className={"trophee" + etat} ref={s}>
      <div className="trophee-photos">
        <img {...tailles(t.image, "(max-width: 860px) 90vw, 42vw")} src={t.image} alt="Mamibelle sur scène avec son diplôme, à côté du trophée" loading="lazy" />
        {t.tenue && <img {...tailles(t.tenue, "(max-width: 860px) 40vw, 18vw")} src={t.tenue} alt="Mamibelle dans la tenue bleu nuit à fleurs de la soirée" loading="lazy" />}
      </div>
      <div>
        <p className="trophee-date">Trophée, {t.date.toLowerCase()}</p>
        <h2>{t.nom}</h2>
        <p>{t.texte}</p>
      </div>
    </section>
  );
}
