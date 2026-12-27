import { Lien } from "@/composants/Cadre";
export default function Introuvable() {
  return (
    <section className="tete">
      <h1>Cette page n’existe pas</h1>
      <Lien className="bouton" href="/">Retour à l’accueil</Lien>
    </section>
  );
}
