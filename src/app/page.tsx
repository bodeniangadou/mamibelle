import Ouverture from "@/composants/Ouverture";
import Evenement from "@/composants/Evenement";
import Rideau from "@/composants/Rideau";
import Rayon from "@/composants/Rayon";
import Defile from "@/composants/Defile";
import Fumee from "@/composants/Fumee";
import Portrait from "@/composants/Portrait";
import Mur from "@/composants/Mur";
import Videos from "@/composants/Videos";
import Provisoire from "@/composants/Provisoire";
import { Lien } from "@/composants/Cadre";
import { site, wa } from "@/site.config";

export default function Accueil() {
  return (
    <>
      <Ouverture />
      <Evenement />
      <Rideau />
      <Rayon />
      <section className="couture">
        <div className="couture-tete">
          <h2>MB Couture</h2>
          <div>
            <p>{site.couture.intro}</p>
            <div className="actions">
              <a className="bouton" href={wa(site.messages.couture)} target="_blank" rel="noopener">Prendre rendez-vous</a>
              <Lien className="lien" href="/couture">Découvrir la couture</Lien>
            </div>
          </div>
        </div>
        <Defile />
      </section>
      <Fumee>
        <h2>MB Wousoulan</h2>
        <p>{site.wousoulan.intro}</p>
        <div className="actions">
          <a className="bouton clair" href={wa(site.messages.wousoulan)} target="_blank" rel="noopener">Commander</a>
          <Lien className="lien" href="/wousoulan">Les senteurs</Lien>
        </div>
      </Fumee>
      <Portrait>
        <p><Lien className="lien" href="/mamibelle">Son histoire</Lien></p>
      </Portrait>
      {site.clientes.length > 0 && (
        <section className="clientes">
          <div className="clientes-tete">
            <h2>Nos chic clientes</h2>
            <Lien className="lien" href="/clientes">Toute la galerie</Lien>
          </div>
          <Mur max={4} />
          <Provisoire />
        </section>
      )}
      <Videos />
    </>
  );
}
