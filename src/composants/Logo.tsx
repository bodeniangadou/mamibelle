import { FIL, LETTRES, RUBAN, VUE } from "@/lib/logo";

/** Logo MB. Les lettres suivent la couleur du texte, le ruban reste doré. */
export default function Logo({ anime = false, className = "" }: { anime?: boolean; className?: string }) {
  const id = anime ? "intro" : "fixe";
  return (
    <svg viewBox={VUE} className={className} role="img" aria-label="MB">
      <defs>
        <linearGradient id={`or-${id}`} gradientUnits="userSpaceOnUse" x1="109" y1="888" x2="1146" y2="538">
          <stop offset="0" stopColor="#C08A25" />
          <stop offset=".24" stopColor="#DDAE45" />
          <stop offset=".42" stopColor="#C48D28" />
          <stop offset=".58" stopColor="#E0B24A" />
          <stop offset=".76" stopColor="#C9952F" />
          <stop offset="1" stopColor="#DBA940" />
        </linearGradient>
        {anime && (
          <>
            <mask id="m-ruban" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
              <path className="i-fil" d={FIL} pathLength={1} stroke="#fff" strokeWidth={130} fill="none" />
            </mask>
            <linearGradient id="g-lettres" x1="0" x2="1" y1="0" y2="0">
              <stop offset=".72" stopColor="#fff" />
              <stop offset="1" stopColor="#000" />
            </linearGradient>
            <mask id="m-lettres" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
              <rect className="i-volet" x="-1700" y="300" width="1700" height="640" fill="url(#g-lettres)" />
            </mask>
          </>
        )}
      </defs>
      <path d={LETTRES} fill="currentColor" fillRule="evenodd" mask={anime ? "url(#m-lettres)" : undefined} />
      <path d={RUBAN} fill={`url(#or-${id})`} fillRule="evenodd" mask={anime ? "url(#m-ruban)" : undefined} />
    </svg>
  );
}
