/** Les photos de medias/evenement existent en deux tailles : le navigateur prend la plus légère qui suffit. */
export const tailles = (src: string, sizes: string) =>
  src.includes("/evenement/") ? { srcSet: `${src.replace(".jpg", "-m.jpg")} 560w, ${src} 900w`, sizes } : {};
