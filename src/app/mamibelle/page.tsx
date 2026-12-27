import type { Metadata } from "next";
import Portrait from "@/composants/Portrait";
import Trophee from "@/composants/Trophee";
import Videos from "@/composants/Videos";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "Mamibelle, la CEO" };

export default function PageMamibelle() {
  const { ceo } = site;
  return (
    <>
      <Portrait titre="h1" />
      <section className="histoire">
        <div>{ceo.histoire.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="histoire-photos">{ceo.photos.map((p) => <img key={p} src={p} alt="Mamibelle en tenue MB" loading="lazy" />)}</div>
      </section>
      <Trophee />
      <Videos />
    </>
  );
}
