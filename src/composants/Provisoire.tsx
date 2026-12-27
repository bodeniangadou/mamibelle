import { provisoire } from "@/site.config";
/** Se cache toute seule quand provisoire = false dans site.config.ts */
export default function Provisoire({ texte = "Photos provisoires" }: { texte?: string }) {
  return provisoire ? <p className="provisoire">{texte}</p> : null;
}
