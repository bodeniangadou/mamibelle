"use client";
import { useEffect, useRef, useState } from "react";
import { jouer } from "@/lib/video";

/** Une vidéo muette en boucle, qui joue seulement quand on la voit. */
export default function Film({ video, image, nom }: { video: string; image: string; nom: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [pres, setPres] = useState(false); // rien ne se charge avant qu'on approche
  useEffect(() => {
    const v = ref.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? jouer(v) : v.pause()), { threshold: 0.15 });
    io.observe(v);
    const proche = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPres(true); proche.disconnect(); } }, { rootMargin: "700px" });
    proche.observe(v);
    return () => { io.disconnect(); proche.disconnect(); };
  }, []);
  return <video ref={ref} src={video} poster={pres ? image : undefined} muted loop playsInline preload="none" aria-label={nom} />;
}
