import { site } from "@/site.config";
import Film from "./Film";

export default function Videos() {
  if (!site.videos.length) return null;
  return (
    <section className="videos">
      <h2>Vu sur TikTok</h2>
      <div className="videos-rang">
        {site.videos.map((v, i) => (
          <a key={v.video} href={v.lien} target="_blank" rel="noopener" aria-label={`Ouvrir le TikTok de Mamibelle, vidéo ${i + 1}`}>
            <Film video={v.video} image={v.image} nom={`Vidéo ${i + 1}`} />
          </a>
        ))}
      </div>
      <a className="lien" href={site.reseaux[0].lien} target="_blank" rel="noopener">Suivre {site.reseaux[0].compte}</a>
    </section>
  );
}
