import type { Metadata } from "next";
import Arrivages from "@/composants/Arrivages";
import { piecesVisibles } from "@/lib/arrivages";
import { site, wa } from "@/site.config";

export const metadata: Metadata = { title: "Disponible maintenant" };
export const revalidate = 3600; // et tout de suite après chaque changement dans /gestion

export default async function PageDisponible() {
  const pieces = await piecesVisibles();
  return (
    <>
      <section className="tete">
        <h1>Disponible maintenant</h1>
        <div>
          <p>{pieces.length ? site.arrivages.intro : site.arrivages.vide}</p>
          <a className="bouton" href={wa(site.messages.arrivages)} target="_blank" rel="noopener">Demander les nouveautés</a>
        </div>
      </section>
      {pieces.length > 0 && <section className="page-corps" data-sans-wa><Arrivages pieces={pieces} /></section>}
    </>
  );
}
