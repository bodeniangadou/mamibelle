"use client";
import { useEffect, useRef } from "react";
import { jouer } from "@/lib/video";

/** Une vidéo muette en boucle, qui joue seulement quand on la voit. */
export default function Film({ video, image, nom }: { video: string; image: string; nom: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? jouer(v) : v.pause()), { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={video} poster={image} muted loop playsInline preload="metadata" aria-label={nom} />;
}
