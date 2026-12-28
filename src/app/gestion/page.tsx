import type { Metadata } from "next";
import Gestion from "@/composants/Gestion";
import MotDePasse from "@/composants/MotDePasse";
import { accesPret, estConnectee } from "@/lib/acces";
import { lirePieces, stockagePret } from "@/lib/arrivages";

export const metadata: Metadata = { title: "Mes arrivages", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PageGestion() {
  const pret = accesPret() && stockagePret();
  return (
    <section className="gestion" data-sans-wa>
      <h1>Mes arrivages</h1>
      {!pret ? <p>Cette page n’est pas encore branchée. Les réglages à faire sont dans LISEZMOI.md, partie 6.</p>
        : (await estConnectee()) ? <Gestion depart={await lirePieces()} /> : <MotDePasse />}
    </section>
  );
}
