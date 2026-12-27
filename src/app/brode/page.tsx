import type { Metadata } from "next";
import Catalogue from "@/composants/Catalogue";
import Provisoire from "@/composants/Provisoire";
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
        <Provisoire />
      </section>
      <dl className="reperes">
        {site.brode.reperes.map((r) => <div key={r.mot}><dt>{r.mot}</dt><dd>{r.texte}</dd></div>)}
      </dl>
    </>
  );
}
