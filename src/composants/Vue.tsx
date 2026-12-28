"use client";
import { useEffect, useState } from "react";

const PANS = 6;

/** Un cadre photo : la nouvelle image se déroule en pans de tissu, ou se fond dans l'ancienne. */
export default function Vue({ src, pans, alt }: { src: string; pans: boolean; alt: string }) {
  const [vue, setVue] = useState({ src, avant: "", pans: false });
  useEffect(() => {
    if (vue.src === src) return;
    let mort = false;
    const im = new Image();
    im.src = src;
    im.decode().catch(() => {}).then(() => { if (!mort) setVue({ src, avant: vue.src, pans }); });
    return () => { mort = true; };
  }, [src, pans, vue.src]);
  return (
    <div className="ev-vue">
      {vue.avant && <img src={vue.avant} alt="" />}
      <img key={vue.src} className={vue.avant ? (vue.pans ? "attend" : "fond") : ""} src={vue.src} alt={alt} loading="lazy" draggable={false} />
      {vue.pans && Array.from({ length: PANS }, (_, i) => (
        <i key={vue.src + i} style={{ "--i": i, left: `${(i * 100) / PANS}%`, backgroundImage: `url(${vue.src})`, backgroundSize: `${PANS * 100}% 100%`, backgroundPosition: `${(i * 100) / (PANS - 1)}% 0` } as React.CSSProperties} />
      ))}
    </div>
  );
}
