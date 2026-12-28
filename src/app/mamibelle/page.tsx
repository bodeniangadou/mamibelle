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
        <div className="histoire-photos">{ceo.photos.map((p) => (p.video ? <Film key={p.image} video={p.video} image={p.image} nom="Mamibelle en tenue MB" /> : <img key={p.image} src={p.image} alt="Mamibelle en tenue MB" loading="lazy" />))}</div>
      </section>
      <Trophee />
    </>
  );
}
