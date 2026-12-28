import "server-only";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, list, put } from "@vercel/blob";

/* Les pièces disponibles, ajoutées par Mamibelle depuis la page /gestion.
   En ligne : rangées dans Vercel Blob. Sur l'ordinateur : dans le dossier « donnees ». */

export type Etat = "nouveau" | "disponible" | "parti";
export type Piece = { id: string; image: string; l: number; h: number; nom: string; prix: string; etat: Etat; le: number };

const enLigne = () => !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
export const stockagePret = () => enLigne() || !process.env.VERCEL;
const dossier = () => path.join(/*turbopackIgnore: true*/ process.cwd(), "donnees");

/* Chaque changement écrit une nouvelle liste : on lit toujours la plus récente, jamais une vieille copie. */
const LISTES = "arrivages/listes/";
const listes = async () => (await list({ prefix: LISTES })).blobs.sort((a, b) => (a.pathname < b.pathname ? 1 : -1));

export async function lirePieces(): Promise<Piece[]> {
  if (enLigne()) {
    const [derniere] = await listes();
    if (!derniere) return [];
    const r = await fetch(derniere.url);
    if (!r.ok) throw new Error(`Liste des arrivages illisible (${r.status})`);
    return r.json();
  }
  try {
    return JSON.parse(await readFile(path.join(dossier(), "liste.json"), "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

/** Ce que voient les clientes : les nouveautés d'abord, sans les pièces parties. */
export async function piecesVisibles() {
  if (!stockagePret()) return [];
  const pieces = (await lirePieces()).filter((p) => p.etat !== "parti");
  return pieces.sort((a, b) => Number(b.etat === "nouveau") - Number(a.etat === "nouveau") || b.le - a.le);
}

export async function ecrirePieces(pieces: Piece[]) {
  const texte = JSON.stringify(pieces);
  if (!enLigne()) {
    await mkdir(dossier(), { recursive: true });
    return writeFile(path.join(dossier(), "liste.json"), texte);
  }
  await put(`${LISTES}${Date.now()}.json`, texte, { access: "public", contentType: "application/json", addRandomSuffix: true });
  // On garde les cinq dernières listes, au cas où.
  const vieilles = (await listes()).slice(5).map((b) => b.url);
  if (vieilles.length) await del(vieilles).catch(() => {});
}

export async function rangerPhoto(id: string, octets: Buffer) {
  if (enLigne()) return (await put(`arrivages/photos/${id}.jpg`, octets, { access: "public", contentType: "image/jpeg", addRandomSuffix: true })).url;
  await mkdir(dossier(), { recursive: true });
  await writeFile(path.join(dossier(), `${id}.jpg`), octets);
  return `/arrivages/${id}.jpg`;
}

export async function jeterPhoto(p: Piece) {
  if (enLigne()) return del(p.image);
  await rm(path.join(dossier(), `${p.id}.jpg`), { force: true });
}

/** Seulement sur l'ordinateur : une photo du dossier « donnees ». */
export async function photoLocale(fichier: string) {
  if (enLigne() || !/^[\w-]+\.jpg$/.test(fichier)) return null;
  const la = await readdir(dossier()).catch(() => [] as string[]);
  return la.includes(fichier) ? readFile(path.join(dossier(), fichier)) : null;
}
