"use client";
import { useRef, useState } from "react";
import { site } from "@/site.config";
import Film from "./Film";
import Autriche from "./Autriche";

/** Nos vidéos : elles tournent toutes seules. On en touche une pour la voir en grand, avec le son. */
export default function Videos() {
  const boite = useRef<HTMLDialogElement>(null);
  const [film, setFilm] = useState<(typeof site.videos)[number] | null>(null);
  if (!site.videos.length) return null;
  return (
    <section className="videos">
      <h2>MB en mouvement</h2>
      <div className="videos-rang">
        {site.videos.map((v) => (
          <button key={v.film} onClick={() => { setFilm(v); boite.current?.showModal(); }} aria-label={`Voir la vidéo ${v.nom} en grand, avec le son`}>
            <Film video={v.video} image={v.image} nom={v.nom} />
            <span>{v.nom}<Autriche /></span>
          </button>
        ))}
      </div>
      <dialog ref={boite} className="visionneuse" aria-label={film ? `Vidéo ${film.nom}` : "Vidéo"} data-lenis-prevent onClose={() => setFilm(null)} onClick={(e) => e.target === boite.current && boite.current?.close()}>
        {film && <video key={film.film} src={film.film} poster={film.image} autoPlay controls playsInline loop />}
        <div>
          <span>{film?.nom}<Autriche /></span>
          <button onClick={() => boite.current?.close()}>Fermer</button>
        </div>
      </dialog>
    </section>
  );
}
