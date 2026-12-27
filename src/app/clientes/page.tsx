import type { Metadata } from "next";
import Mur from "@/composants/Mur";
import Provisoire from "@/composants/Provisoire";
import { site, wa } from "@/site.config";

export const metadata: Metadata = { title: "Nos chic clientes" };

export default function PageClientes() {
  return (
    <>
      <section className="tete">
        <h1>Nos chic clientes</h1>
        <div>
          <p>Vous portez du MB ? Votre photo a sa place ici.</p>
          <a className="bouton" href={wa(site.messages.photo)} target="_blank" rel="noopener">Envoyer ma photo</a>
        </div>
      </section>
      <section className="page-corps">
        <Mur />
        <Provisoire />
      </section>
    </>
  );
}
