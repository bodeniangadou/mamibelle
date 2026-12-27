"use client";
import { useEffect, useRef } from "react";
import { creerFumee } from "@/lib/fumee";

/** La fumée du wousoulan suit la souris ou le doigt. */
export default function Fumee({ children }: { children: React.ReactNode }) {
  const toile = useRef<HTMLCanvasElement>(null);
  useEffect(() => creerFumee(toile.current!), []);
  return (
    <section className="wousoulan">
      <canvas ref={toile} aria-hidden="true" />
      <div className="wousoulan-texte">{children}</div>
    </section>
  );
}
