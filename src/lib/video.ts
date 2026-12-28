/** Lance une vidéo. Répond « vrai » si elle joue avec le son. Si le téléphone refuse, on réessaie dès que la personne touche l'écran. */
export function jouer(v: HTMLVideoElement, son = false): Promise<boolean> {
  v.muted = !son;
  v.defaultMuted = !son;
  v.playsInline = true;
  const p = v.play();
  return p.then(() => !v.muted).catch((e) => {
    if (e.name === "AbortError") return false; // mise en pause volontaire
    v.muted = true;
    v.play().catch(() => {
      const reessayer = () => {
        const r = v.getBoundingClientRect();
        if (v.isConnected && r.bottom > 0 && r.top < innerHeight) v.play().catch(() => {});
      };
      for (const e of ["touchend", "click", "keydown"]) addEventListener(e, reessayer, { once: true, passive: true });
    });
    return false;
  });
}
