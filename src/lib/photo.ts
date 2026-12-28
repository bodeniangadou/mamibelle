/** Les photos de medias/evenement et medias/clientes existent en deux tailles : le navigateur prend la plus légère qui suffit. */
export const tailles = (src: string, sizes: string) =>
  /\/(evenement|clientes)\//.test(src) ? { srcSet: `${src.replace(".jpg", "-m.jpg")} 560w, ${src} 900w`, sizes } : {};
