/** Ces photos existent en deux tailles (nom.jpg et nom-m.jpg) : le navigateur prend la plus légère qui suffit. */
export const tailles = (src: string, sizes: string) => {
  const m = src.replace(".jpg", "-m.jpg");
  if (/\/(evenement|clientes)\//.test(src)) return { srcSet: `${m} 560w, ${src} 900w`, sizes };
  if (/\/(trophee|robe-bleue)\.jpg$/.test(src)) return { srcSet: `${m} 640w, ${src} 1200w`, sizes };
  return {};
};
