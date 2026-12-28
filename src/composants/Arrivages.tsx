import { site, wa } from "@/site.config";
import type { Piece } from "@/lib/arrivages";

/** Les pièces disponibles : chaque photo garde sa forme, rien n'est coupé. */
export default function Arrivages({ pieces }: { pieces: Piece[] }) {
  return (
    <ul className="arrivages">
      {pieces.map((p) => (
        <li key={p.id} style={{ "--forme": p.l / p.h } as React.CSSProperties}>
          <a href={wa(site.messages.arrivage(p.nom, p.image.startsWith("http") ? p.image : ""))} target="_blank" rel="noopener">
            <img src={p.image} width={p.l} height={p.h} alt={p.nom || "Pièce disponible chez MB"} loading="lazy" />
            {p.etat === "nouveau" && <em>Nouveau</em>}
            {p.nom && <b>{p.nom}</b>}
            {p.prix && <span>{p.prix}</span>}
            <span className="arrivage-lien">Je la veux</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
