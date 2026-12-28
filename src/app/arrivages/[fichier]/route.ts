import { photoLocale } from "@/lib/arrivages";

export async function GET(_: Request, { params }: { params: Promise<{ fichier: string }> }) {
  const photo = await photoLocale((await params).fichier);
  if (!photo) return new Response("Introuvable", { status: 404 });
  return new Response(new Uint8Array(photo), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" } });
}
