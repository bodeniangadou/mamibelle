import type { Metadata } from "next";
import Defile from "@/composants/Defile";
import Occasions from "@/composants/Occasions";
import Demande from "@/composants/Demande";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "MB Couture" };

export default function PageCouture() {
  return (
    <>
      <section className="tete">
        <h1>MB Couture</h1>
        <p>{site.couture.intro}</p>
      </section>
      <Defile />
      <Occasions />
      <section className="etapes">
        <h2>Du premier essai au grand jour</h2>
        <ol>{site.couture.etapes.map((e) => <li key={e.nom}><h3>{e.nom}</h3><p>{e.texte}</p></li>)}</ol>
      </section>
      <Demande />
    </>
  );
}
