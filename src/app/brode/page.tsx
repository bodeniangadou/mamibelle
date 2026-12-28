import type { Metadata } from "next";
import Catalogue from "@/composants/Catalogue";
import Film from "@/composants/Film";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "MB Brodé" };

export default function PageBrode() {
  return (
    <>
      <section className="tete">
        <h1>MB Brodé</h1>
        <p>{site.brode.intro}</p>
      </section>
      <section className="page-corps">
        <Catalogue />
      </section>
      <section className="pres">
        <h2>Le brodé, de tout près</h2>
        <div>{site.brode.pres.map((v, i) => <Film key={v.video} video={v.video} image={v.image} nom={`Le brodé filmé de près, vidéo ${i + 1}`} />)}</div>
      </section>
      <dl className="reperes">
        {site.brode.reperes.map((r) => <div key={r.mot}><dt>{r.mot}</dt><dd>{r.texte}</dd></div>)}
      </dl>
    </>
  );
}
