/** Bord festonné et ajouré, comme la lisière d'un brodé. */
export default function Ourlet({ id }: { id: string }) {
  return (
    <svg className="ourlet" width="100%" height="110" aria-hidden="true">
      <defs>
        <pattern id={id} width="72" height="110" patternUnits="userSpaceOnUse">
          <path fillRule="evenodd" className="ourlet-fond" d="M0 0H72V58C72 84 56 98 36 98S0 84 0 58ZM36 60a9 13 0 1 0 .01 0ZM14 44a5 5 0 1 0 .01 0ZM58 44a5 5 0 1 0 .01 0ZM36 28a4 6 0 1 0 .01 0Z" />
          <path d="M0 58C0 84 16 98 36 98S72 84 72 58" fill="none" stroke="#C9952F" strokeWidth="2.5" />
          <path d="M36 60a9 13 0 1 0 .01 0ZM14 44a5 5 0 1 0 .01 0ZM58 44a5 5 0 1 0 .01 0ZM36 28a4 6 0 1 0 .01 0Z" fill="none" stroke="#C9952F" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect width="100%" height="110" fill={`url(#${id})`} />
    </svg>
  );
}
