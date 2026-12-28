"use client";
import { useEffect, useRef, useState } from "react";
import { ajouter, modifier, sortir, supprimer, type Reponse } from "@/app/gestion/actions";
import type { Etat, Piece } from "@/lib/arrivages";

const etats: [Etat, string][] = [["nouveau", "Nouveau"], ["disponible", "Disponible"], ["parti", "Vendu"]];
type Choix = { cle: number; apercu: string; photo: Blob; l: number; h: number; nom: string; prix: string };

/** La photo est allégée dans le téléphone avant de partir : l'envoi reste rapide, même en 3G. */
async function alleger(f: File) {
  const src = URL.createObjectURL(f);
  try {
    const img = new Image();
    img.src = src;
    await img.decode();
    const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * k);
    c.height = Math.round(img.naturalHeight * k);
    const x = c.getContext("2d")!;
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(img, 0, 0, c.width, c.height);
    const photo = await new Promise<Blob>((ok, non) => c.toBlob((b) => (b ? ok(b) : non()), "image/jpeg", 0.84));
    return { photo, l: c.width, h: c.height, apercu: URL.createObjectURL(photo) };
  } finally {
    URL.revokeObjectURL(src);
  }
}

export default function Gestion({ depart }: { depart: Piece[] }) {
  const [pieces, setPieces] = useState(depart);
  const [choix, setChoix] = useState<Choix[]>([]);
  const [occupe, setOccupe] = useState(false);
  const [message, setMessage] = useState("");
  const [aSupprimer, setASupprimer] = useState("");
  const cle = useRef(0);

  // Des photos choisies mais pas envoyées : le téléphone prévient avant de quitter la page.
  useEffect(() => {
    if (!choix.length) return;
    const f = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", f);
    return () => removeEventListener("beforeunload", f);
  }, [choix.length]);

  const prendre = async (fichiers: File[]) => {
    setOccupe(true);
    setMessage("Préparation des photos…");
    let ratees = 0;
    for (const f of fichiers) {
      try {
        const p = await alleger(f);
        setChoix((c) => [...c, { ...p, cle: cle.current++, nom: "", prix: "" }]);
      } catch { ratees++; }
    }
    setMessage(ratees ? `${ratees} photo${ratees > 1 ? "s" : ""} impossible${ratees > 1 ? "s" : ""} à ouvrir. Essayez avec une capture d’écran de la photo.` : "");
    setOccupe(false);
  };
  const ecrire = (k: number, c: Partial<Choix>) => setChoix((l) => l.map((x) => (x.cle === k ? { ...x, ...c } : x)));
  const retirer = (x: Choix) => { URL.revokeObjectURL(x.apercu); setChoix((l) => l.filter((y) => y.cle !== x.cle)); };

  const faire = async (f: () => Promise<Reponse>, bien: string) => {
    try {
      const r = await f();
      if (r.pieces) setPieces(r.pieces);
      setMessage(r.erreur ?? bien);
      return !r.erreur;
    } catch {
      setMessage("La connexion a coupé. Réessayez.");
      return false;
    }
  };
  const agir = async (f: () => Promise<Reponse>, bien: string) => {
    setOccupe(true);
    const ok = await faire(f, bien);
    setOccupe(false);
    return ok;
  };

  const publier = async () => {
    setOccupe(true);
    const total = choix.length;
    for (const [n, x] of choix.entries()) {
      setMessage(`Envoi de la photo ${n + 1} sur ${total}…`);
      const d = new FormData();
      d.set("photo", x.photo, "photo.jpg");
      d.set("l", String(x.l)); d.set("h", String(x.h)); d.set("nom", x.nom); d.set("prix", x.prix);
      if (!(await faire(() => ajouter(d), total > 1 ? "C’est en ligne, vos photos sont sur le site." : "C’est en ligne, votre photo est sur le site."))) break;
      retirer(x);
    }
    setOccupe(false);
  };

  return (
    <>
      <label className={"gestion-ajout" + (occupe ? " attend" : "")}>
        <input type="file" accept="image/*" multiple disabled={occupe} onChange={(e) => { const f = [...(e.target.files ?? [])]; e.target.value = ""; if (f.length) prendre(f); }} />
        <span>Ajouter des photos</span>
        <small>Vous pouvez en choisir plusieurs à la fois.</small>
      </label>

      {choix.length > 0 && (
        <div className="gestion-choix">
          {choix.map((x) => (
            <div key={x.cle} className="gestion-piece">
              <img src={x.apercu} alt="Photo à mettre en ligne" />
              <div className="gestion-champs">
                <label>Nom (si vous voulez)<input value={x.nom} maxLength={60} placeholder="Brodé vert émeraude" onChange={(e) => ecrire(x.cle, { nom: e.target.value })} /></label>
                <label>Prix (si vous voulez)<input value={x.prix} maxLength={30} placeholder="75 000 F" onChange={(e) => ecrire(x.cle, { prix: e.target.value })} /></label>
                <button className="lien" disabled={occupe} onClick={() => retirer(x)}>Enlever cette photo</button>
              </div>
            </div>
          ))}
          <button className="bouton" disabled={occupe} onClick={publier}>Mettre en ligne</button>
        </div>
      )}

      <p className="gestion-message" role="status">{message}</p>

      <h2>Sur le site</h2>
      {!pieces.length && <p>Rien pour l’instant. Ajoutez une première photo.</p>}
      <div className="gestion-liste">
        {pieces.map((p) => (
          <div key={p.id} className={"gestion-piece" + (p.etat === "parti" ? " partie" : "")}>
            <img src={p.image} width={p.l} height={p.h} alt={p.nom || "Pièce sans nom"} loading="lazy" />
            <div className="gestion-champs">
              <div className="gestion-etats" role="group" aria-label="État">
                {etats.map(([e, t]) => (
                  <button key={e} aria-pressed={p.etat === e} disabled={occupe} onClick={() => p.etat !== e && agir(() => modifier(p.id, { etat: e }), e === "parti" ? "Vendu : la photo n’est plus sur le site." : "C’est changé sur le site.")}>{t}</button>
                ))}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); agir(() => modifier(p.id, { nom: String(f.get("nom")), prix: String(f.get("prix")) }), "Nom et prix enregistrés."); }}>
                <label>Nom<input name="nom" defaultValue={p.nom} maxLength={60} /></label>
                <label>Prix<input name="prix" defaultValue={p.prix} maxLength={30} /></label>
                <button className="lien" disabled={occupe}>Enregistrer</button>
              </form>
              {aSupprimer === p.id ? (
                <div className="actions">
                  <button className="bouton" disabled={occupe} onClick={async () => { await agir(() => supprimer(p.id), "La photo est supprimée."); setASupprimer(""); }}>Oui, supprimer</button>
                  <button className="lien" onClick={() => setASupprimer("")}>Non, garder</button>
                </div>
              ) : <button className="lien" disabled={occupe} onClick={() => setASupprimer(p.id)}>Supprimer la photo</button>}
            </div>
          </div>
        ))}
      </div>
      <button className="lien" onClick={() => sortir()}>Me déconnecter</button>
    </>
  );
}
