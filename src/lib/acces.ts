import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/* La page de gestion est protégée par le mot de passe MOT_DE_PASSE (réglage de l'hébergeur, ou fichier .env.local).
   Changer le mot de passe déconnecte tous les téléphones. */
const NOM = "mb-gestion", JOURS = 60;
const secret = () => process.env.MOT_DE_PASSE ?? "";
export const accesPret = () => secret().length >= 10;

const signe = (t: string) => createHmac("sha256", secret()).update(t).digest("hex");
const pareil = (a: string, b: string) => {
  const [x, y] = [a, b].map((t) => createHmac("sha256", "comparaison").update(t).digest());
  return timingSafeEqual(x, y);
};

export async function estConnectee() {
  if (!accesPret()) return false;
  const [fin, sceau] = ((await cookies()).get(NOM)?.value ?? "").split(".");
  return !!sceau && Number(fin) > Date.now() && pareil(sceau, signe(fin));
}

export async function ouvrir(motDePasse: string) {
  if (!accesPret()) return false;
  await new Promise((r) => setTimeout(r, 800)); // ralentit celui qui essaie au hasard
  if (!pareil(motDePasse.trim(), secret())) return false;
  const fin = String(Date.now() + JOURS * 864e5);
  (await cookies()).set(NOM, `${fin}.${signe(fin)}`, { httpOnly: true, sameSite: "strict", secure: !!process.env.VERCEL, path: "/", maxAge: JOURS * 86400 });
  return true;
}
export const fermer = async () => { (await cookies()).delete(NOM); };
