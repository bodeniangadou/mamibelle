import type { Metadata } from "next";
import Portrait from "@/composants/Portrait";
import Trophee from "@/composants/Trophee";
import Film from "@/composants/Film";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "Mamibelle, la CEO" };

export default function PageMamibelle() {
  const { ceo } = site;
  return (
    <>
      <Portrait titre="h1" />
      <section className="histoire">
        <div>{ceo.histoire.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="histoire-photos">{ceo.photos.map((p) => (
          <figure key={p.image} style={{ "--forme": p.forme } as React.CSSProperties}>
            {p.video ? <Film video={p.video} image={p.image} nom={p.texte} /> : <img src={p.image} alt={p.texte} loading="lazy" />}
          </figure>
        ))}</div>
      </section>
      <Trophee />
    </>
  );
}
