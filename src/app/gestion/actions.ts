"use server";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { estConnectee, fermer, ouvrir } from "@/lib/acces";
import { ecrirePieces, jeterPhoto, lirePieces, rangerPhoto, stockagePret, type Etat, type Piece } from "@/lib/arrivages";

export type Reponse = { pieces?: Piece[]; erreur?: string };
const etats: Etat[] = ["nouveau", "disponible", "parti"];
const court = (v: unknown, n: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);

export async function entrer(_: string, f: FormData) {
  if (!(await ouvrir(String(f.get("mdp") ?? "")))) return "Ce n’est pas le bon mot de passe.";
  revalidatePath("/gestion");
  return "";
}
export async function sortir() {
  await fermer();
  revalidatePath("/gestion");
}

/** Toutes les modifications passent par ici : accès vérifié, liste enregistrée, site mis à jour. */
async function changer(f: (pieces: Piece[]) => Piece[] | Promise<Piece[]>): Promise<Reponse> {
  if (!(await estConnectee())) return { erreur: "Vous êtes déconnectée. Rechargez la page et remettez le mot de passe." };
  if (!stockagePret()) return { erreur: "Le rangement des photos n’est pas encore branché." };
  try {
    const pieces = await f(await lirePieces());
    await ecrirePieces(pieces);
    revalidatePath("/");
    revalidatePath("/disponible");
    return { pieces };
  } catch (e) {
    console.error(e);
    return { erreur: "Ça n’a pas été enregistré. Vérifiez la connexion et réessayez." };
  }
}

export async function ajouter(f: FormData): Promise<Reponse> {
  if (!(await estConnectee())) return { erreur: "Vous êtes déconnectée. Rechargez la page et remettez le mot de passe." };
  const photo = f.get("photo");
  const l = Number(f.get("l")), h = Number(f.get("h"));
  if (!(photo instanceof File) || photo.size > 4e6 || !(l > 0 && l < 5000 && h > 0 && h < 5000)) return { erreur: "Cette photo n’a pas pu être envoyée." };
  const octets = Buffer.from(await photo.arrayBuffer());
  if (octets.subarray(0, 3).toString("hex") !== "ffd8ff") return { erreur: "Cette photo n’a pas pu être envoyée." };
  return changer(async (pieces) => {
    const id = randomUUID();
    const image = await rangerPhoto(id, octets);
    return [{ id, image, l, h, nom: court(f.get("nom"), 60), prix: court(f.get("prix"), 30), etat: "nouveau", le: Date.now() }, ...pieces];
  });
}

export async function modifier(id: string, c: { nom?: string; prix?: string; etat?: Etat }) {
  return changer((pieces) => pieces.map((p) => p.id !== id ? p : {
    ...p,
    nom: c.nom === undefined ? p.nom : court(c.nom, 60),
    prix: c.prix === undefined ? p.prix : court(c.prix, 30),
    etat: c.etat && etats.includes(c.etat) ? c.etat : p.etat,
  }));
}

export async function supprimer(id: string) {
  let partie: Piece | undefined;
  const r = await changer((pieces) => { partie = pieces.find((p) => p.id === id); return pieces.filter((p) => p.id !== id); });
  if (r.pieces && partie) await jeterPhoto(partie).catch(console.error);
  return r;
}
