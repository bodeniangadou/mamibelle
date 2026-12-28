/* ============================================================
   TOUT SE CHANGE ICI : textes, numéro, réseaux, photos.
   Une valeur vide ("" ou []) cache automatiquement sa partie.
   Pour une photo : remplacez le fichier dans public/medias en
   gardant le même nom, sans rien toucher ici.
   ============================================================ */

/** Les couleurs du filtre des chic clientes, avec leur pastille. */
export const teintes: Record<string, string> = {
  Blanc: "#ece6da", Bleu: "#1f3d7a", Vert: "#0f6b5c", "Rose et rouge": "#b01f6e", Noir: "#141212", "Brun et gris": "#8a5a3a",
};

export type Cliente = { image: string; couleur: string; nom: string };

export type Brode = {
  nom: string; // écrit sur la fiche et dans le message WhatsApp
  photos: string[]; // le brodé porté, en entier. La 1re et la 2e se voient en premier
  mini: string; // la petite image
  couleur: string; // sert au filtre par couleur
  teinte: string; // la pastille de couleur
  marque: string; // ex. "HKG" ("" si vous ne savez pas)
  type: string; // ex. "Voile" ("" si vous ne savez pas)
};

// Les photos d'une tenue : medias/evenement/nom-1.jpg, nom-2.jpg... (900 x 1600),
// leur copie légère nom-1-m.jpg... (560 x 996) et nom-mini.jpg (144 x 256)
const serie = (nom: string, combien: number) => ({
  photos: Array.from({ length: combien }, (_, i) => `/medias/evenement/${nom}-${i + 1}.jpg`),
  mini: `/medias/evenement/${nom}-mini.jpg`,
});

/** Les photos de medias/clientes, par leur numéro. */
const client = (...n: number[]) => ({
  photos: n.map((x) => `/medias/clientes/cliente-${x}.jpg`),
  mini: `/medias/clientes/cliente-${n[0]}-m.jpg`,
});

/** Combien de brodés passent dans l'éventail de l'accueil : les premiers de la liste. */
export const eventail = 11;

export const brodes: Brode[] = [
  { nom: "Fuchsia", ...client(6, 20), couleur: "Rose", teinte: "#b01f6e", marque: "", type: "" },
  { nom: "Bleu roi", ...client(1), couleur: "Bleu", teinte: "#1f3d8a", marque: "", type: "" },
  { nom: "Vert jade", ...client(18), couleur: "Vert", teinte: "#0f7a56", marque: "", type: "" },
  { nom: "Blanc neige", ...client(16), couleur: "Blanc", teinte: "#f4f1ea", marque: "", type: "" },
  { nom: "Rouge braise", ...client(10), couleur: "Rouge", teinte: "#c2402a", marque: "", type: "" },
  { nom: "Bleu canard", ...client(22), couleur: "Bleu", teinte: "#0f6274", marque: "", type: "" },
  { nom: "Bordeaux à roses", ...client(17), couleur: "Rouge", teinte: "#7a1f3a", marque: "", type: "" },
  { nom: "Noir perlé", ...client(24), couleur: "Noir", teinte: "#141212", marque: "", type: "" },
  { nom: "Bleu saphir", ...client(7), couleur: "Bleu", teinte: "#24346f", marque: "", type: "" },
  { nom: "Blanc ivoire", ...client(8), couleur: "Blanc", teinte: "#e9e0cd", marque: "", type: "" },
  { nom: "Gris à pétales", ...client(3), couleur: "Gris", teinte: "#8a9a96", marque: "", type: "" },
  { nom: "Turquoise ajouré", ...client(2), couleur: "Vert", teinte: "#137f86", marque: "", type: "" },
  { nom: "Cuivre", ...client(13), couleur: "Brun", teinte: "#9a5a34", marque: "", type: "" },
  { nom: "Vert forêt", ...client(9), couleur: "Vert", teinte: "#14432f", marque: "", type: "" },
  { nom: "Bleu étoilé", ...client(4, 23), couleur: "Bleu", teinte: "#18305e", marque: "", type: "" },
  { nom: "Noir ample", ...client(15), couleur: "Noir", teinte: "#1a1716", marque: "", type: "" },
  { nom: "Brun à volutes", ...client(21), couleur: "Brun", teinte: "#5d3a30", marque: "", type: "" },
  { nom: "Vert lagon", ...client(5), couleur: "Vert", teinte: "#0e6f66", marque: "", type: "" },
  { nom: "Bleu et noir", ...client(11), couleur: "Bleu", teinte: "#152c45", marque: "", type: "" },
  { nom: "Blanc nacré", ...client(12), couleur: "Blanc", teinte: "#efe9e2", marque: "", type: "" },
  { nom: "Bleu marine", ...client(14), couleur: "Bleu", teinte: "#131a40", marque: "", type: "" },
  { nom: "Blanc à fleurs", ...client(25), couleur: "Blanc", teinte: "#f1ede6", marque: "", type: "" },
  { nom: "Bleu lagune", ...client(26), couleur: "Vert", teinte: "#148a86", marque: "", type: "" },
  { nom: "Grand blanc", ...client(19), couleur: "Blanc", teinte: "#f3eee4", marque: "", type: "" },
  { nom: "Prune et noir", ...serie("prune", 5), couleur: "Prune", teinte: "#7a1246", marque: "", type: "" },
  { nom: "Blanc", ...serie("blanc", 9), couleur: "Blanc", teinte: "#f1ede4", marque: "", type: "" },
  { nom: "Vert émeraude", ...serie("emeraude", 5), couleur: "Vert", teinte: "#125a58", marque: "", type: "" },
  { nom: "Grenat", ...serie("grenat", 4), couleur: "Rouge", teinte: "#6d1020", marque: "", type: "" },
  { nom: "Bleu nuit", ...serie("bleu", 5), couleur: "Bleu", teinte: "#17224f", marque: "", type: "" },
  { nom: "Turquoise", ...serie("turquoise", 1), couleur: "Vert", teinte: "#12999a", marque: "HKG", type: "" },
  { nom: "Noir", ...serie("noir", 3), couleur: "Noir", teinte: "#161413", marque: "", type: "" },
  { nom: "Vert nuit", ...serie("vertnuit", 1), couleur: "Vert", teinte: "#163328", marque: "HKG", type: "" },
  { nom: "Gris à fleurs", ...serie("fleurs", 3), couleur: "Gris", teinte: "#7d8388", marque: "", type: "" },
];

export const site = {
  slogan: ["La référence", "du brodé"],
  accroche: "Brodés de luxe HKG, couture sur mesure et wousoulan, à Bamako.",

  // L'adresse du site une fois en ligne, ex. "https://mb-mamibelle.com". Il la faut pour l'image d'aperçu sur WhatsApp.
  adresse: "",

  telephone: "+223 73 72 74 74",
  whatsapp: "22373727474",
  quartier: "Baco-Djicoroni, Bamako",
  carte: "https://www.google.com/maps/search/?api=1&query=Baco-Djicoroni+Bamako",
  horaires: "", // ex. "Du lundi au samedi, 9h à 19h"

  reseaux: [
    { nom: "TikTok", compte: "@mamibellechoco", lien: "https://www.tiktok.com/@mamibellechoco" },
    { nom: "Snapchat", compte: "mamibelle223", lien: "https://www.snapchat.com/add/mamibelle223" },
    { nom: "Instagram", compte: "@mamibelle_", lien: "https://www.instagram.com/mamibelle_/" },
    { nom: "Instagram", compte: "@mb_mamibelle", lien: "https://www.instagram.com/mb_mamibelle/" },
  ],

  // « Disponible maintenant ». Les photos s'ajoutent depuis la page /gestion, pas ici.
  arrivages: {
    intro: "Les pièces à prendre tout de suite chez MB. Touchez une photo pour la demander sur WhatsApp.",
    vide: "Les prochains arrivages seront bientôt ici. Écrivez-nous pour savoir ce qu’il y a en ce moment.",
  },

  // Messages WhatsApp déjà écrits
  messages: {
    general: "Bonjour MB, je viens de voir votre site. J’aimerais avoir des informations.",
    brode: (nom: string) => `Bonjour MB, je suis intéressée par le brodé « ${nom} ». Est-il disponible ?`,
    coudre: (nom: string) => `Bonjour MB Couture, j’aimerais faire coudre une tenue dans le brodé « ${nom} ».`,
    arrivages: "Bonjour MB, quels sont vos nouveaux arrivages ?",
    arrivage: (nom: string, photo: string) => `Bonjour MB, je veux ${nom ? `« ${nom} »` : "une pièce"} vue dans « Disponible maintenant ». Est-ce encore disponible ?${photo ? ` ${photo}` : ""}`,
    couture: "Bonjour MB Couture, j’aimerais prendre rendez-vous pour une tenue sur mesure.",
    tenue: (nom: string) => `Bonjour MB, j’ai vu la tenue « ${nom} » sur votre site. J’aimerais la même pour mon événement.`,
    wousoulan: "Bonjour MB Wousoulan, j’aimerais commander. Quelles senteurs avez-vous ?",
    senteur: (nom: string) => `Bonjour MB Wousoulan, je suis intéressée par : ${nom}.`,
    cliente: (n: number, couleur: string) => `Bonjour MB, j’ai vu la photo ${n} de vos chic clientes (couleur : ${couleur.toLowerCase()}). J’aimerais la même tenue.`,
    photo: "Bonjour MB, je vous envoie ma photo en tenue MB pour la galerie des chic clientes.",
  },

  // L'ouverture. Chaque vidéo a son propre son. Ils sont à la suite dans un seul fichier :
  // "debut" et "duree" (en secondes) disent où se trouve celui de chaque vidéo.
  sons: "/medias/ouverture/sons.m4a",
  ouverture: [
    { video: "/medias/films/ouverture-rouge.mp4", image: "/medias/films/ouverture-rouge.jpg", nom: "Rouge à roses", cadre: "50% 50%", debut: 0, duree: 6.1 },
    { video: "/medias/films/ouverture-blanc.mp4", image: "/medias/films/ouverture-blanc.jpg", nom: "Blanc et or", cadre: "50% 30%", debut: 7.1, duree: 8.5 },
    { video: "/medias/films/ouverture-vert.mp4", image: "/medias/films/ouverture-vert.jpg", nom: "Vert émeraude", cadre: "50% 22%", debut: 16.6, duree: 8.5 },
    { video: "/medias/films/ouverture-grenat.mp4", image: "/medias/films/ouverture-grenat.jpg", nom: "Grenat", cadre: "50% 40%", debut: 26.1, duree: 8.5 },
    { video: "/medias/films/ouverture-fuchsia.mp4", image: "/medias/films/ouverture-fuchsia.jpg", nom: "Fuchsia", cadre: "50% 25%", debut: 35.6, duree: 8.5 },
  ],

  // Un seul événement, toutes les tenues dans l'ordre. La plus récente passe en premier. "fond" est la couleur derrière les photos.
  evenement: {
    moment: "La cliente du moment",
    titre: "Du début à la fin, c’est MB.",
    texte: "Un seul événement, trois tenues, et les trois ont été confectionnées par Mamibelle.",
    signature: "Confectionnée par Mamibelle",
    // Seulement les tenues qu'elle a vraiment faites
    tenues: [
      { nom: "Blanc et or", fond: "#40290a", ...serie("blanc", 9) },
      { nom: "Vert bouteille", fond: "#0a3533", ...serie("emeraude", 5) },
      { nom: "Rouge et noir", fond: "#35091f", ...serie("prune", 5) },
    ],
  },

  brode: {
    accueil: "Des brodés de luxe HKG, vus comme ils se portent. Trouvez votre couleur.",
    intro: "Des brodés de luxe, choisis pièce par pièce. Trouvez votre couleur, puis demandez le vôtre.",
    // Le tissu filmé de près
    pres: ["vert", "argent", "grenat"].map((n) => ({ video: `/medias/films/pres-${n}.mp4`, image: `/medias/films/pres-${n}.jpg` })),
    reperes: [
      { mot: "HKG", texte: "La marque. Une maison de broderie autrichienne, connue pour ses brodés de luxe." },
      { mot: "Le voile", texte: "Un type de brodé. Il est léger, c’est pour ça qu’on l’appelle voile." },
    ],
  },

  couture: {
    intro: "Vous choisissez le brodé, MB Couture en fait une tenue à vos mesures.",
    // Les tenues du défilé. "video" est facultatif.
    tenues: [
      { image: "/medias/films/blanc.jpg", video: "/medias/films/blanc.mp4", nom: "Blanc, le grand volume" },
      { image: "/medias/clientes/cliente-13.jpg", video: "", nom: "Cuivre" },
      { image: "/medias/clientes/cliente-2.jpg", video: "", nom: "Turquoise, la traîne" },
      { image: "/medias/films/fuchsia.jpg", video: "/medias/films/fuchsia.mp4", nom: "Fuchsia drapé" },
      { image: "/medias/clientes/cliente-9.jpg", video: "", nom: "Vert forêt, les manches capes" },
      { image: "/medias/clientes/cliente-4.jpg", video: "", nom: "Bleu étoilé" },
      { image: "/medias/films/fleurs.jpg", video: "/medias/films/fleurs.mp4", nom: "Brun à fleurs jaunes" },
      { image: "/medias/clientes/cliente-15.jpg", video: "", nom: "Noir ample" },
      { image: "/medias/clientes/cliente-21.jpg", video: "", nom: "Brun à volutes, coupe sirène" },
    ],
    occasions: [
      { nom: "Mariage", image: "/medias/clientes/cliente-19.jpg", texte: "Pour la mariée, ses sœurs et ses amies : une tenue qui se voit de loin et se regarde de près." },
      { nom: "Baptême", image: "/medias/clientes/cliente-5.jpg", texte: "Une coupe élégante et confortable, du matin jusqu’au dernier invité." },
      { nom: "Fête", image: "/medias/clientes/cliente-11.jpg", texte: "Tabaski, Ramadan ou anniversaire : la tenue neuve que tout le monde attend." },
      { nom: "Soirée", image: "/medias/clientes/cliente-24.jpg", texte: "Un corsage travaillé, une traîne, et toute la lumière sur vous." },
    ],
    etapes: [
      { nom: "Choisir", texte: "Votre brodé et votre modèle." },
      { nom: "Mesurer", texte: "On prend vos mesures, à la boutique." },
      { nom: "Essayer", texte: "On ajuste sur vous, au centimètre." },
      { nom: "Porter", texte: "Votre tenue est prête pour le grand jour." },
    ],
  },

  wousoulan: {
    intro: "Une braise, une pincée, et toute la maison sent bon.",
    senteurs: [
      { nom: "Wousoulan", image: "/medias/wousoulan/senteur-1.jpg", texte: "Celui qu’on brûle pour accueillir et pour se faire belle." },
      { nom: "Encens", image: "/medias/wousoulan/senteur-2.jpg", texte: "Une fumée douce, qui reste dans les tissus." },
      { nom: "Senteurs", image: "/medias/wousoulan/senteur-3.jpg", texte: "Pour la chambre, le salon et les habits." },
    ],
    gestes: [
      { nom: "La braise", texte: "Allumez le charbon dans l’encensoir et attendez qu’il soit bien rouge." },
      { nom: "La pincée", texte: "Posez une petite pincée de wousoulan dessus." },
      { nom: "La fumée", texte: "Laissez-la monter, fenêtre un peu ouverte, loin des enfants." },
    ],
  },

  ceo: {
    nom: "Mamibelle",
    role: "CEO de MB",
    portrait: "/medias/mamibelle/portrait-vert.jpg",
    texte: "Derrière MB Brodé, MB Couture et MB Wousoulan, il y a une seule femme et une seule signature : la sienne.",
    histoire: [
      "Mamibelle porte ce qu’elle vend. Sur ses vidéos, on voit le brodé bouger, la coupe tomber, les détails de près.",
      "C’est comme ça que ses clientes l’ont connue, et c’est comme ça qu’elle présente encore chaque nouveauté.",
    ],
    devise: "L’élégance est la seule beauté qui ne se fane jamais",
    abonnes: "164,5K",
    abonnesTexte: "abonnés la suivent sur TikTok",
    // "video" est facultatif. "forme" = largeur divisée par hauteur : la photo se voit ainsi en entier.
    photos: [
      { image: "/medias/mamibelle/photo-rose.jpg", video: "", forme: 900 / 1638, texte: "Mamibelle en brodé fuchsia" },
      { image: "/medias/mamibelle/portrait.jpg", video: "", forme: 916 / 1662, texte: "Mamibelle en brodé vert bouteille" },
      { image: "/medias/mamibelle/photo-3.jpg", video: "", forme: 760 / 960, texte: "Mamibelle en brodé vert turquoise" },
      { image: "/medias/videos/video-3.jpg", video: "/medias/videos/video-3.mp4", forme: 9 / 16, texte: "Mamibelle en brodé rouge" },
    ],
  },

  // Le trophée. Videz "nom" pour cacher la section.
  trophee: {
    nom: "Influence féminine",
    date: "Août 2026",
    texte: "Mamibelle a reçu le trophée de l’influence féminine. Sur scène, elle portait un brodé bleu nuit à fleurs.",
    image: "/medias/mamibelle/trophee.jpg",
    tenue: "/medias/mamibelle/robe-bleue.jpg",
  },

  // "nom" est facultatif. Mettez seulement des clientes d'accord pour y être.
  // "couleur" sert au filtre de la galerie (les couleurs possibles sont dans "teintes", en haut).
  clientes: [
    { image: "/medias/clientes/cliente-1.jpg", couleur: "Bleu", nom: "" },
    { image: "/medias/clientes/cliente-2.jpg", couleur: "Vert", nom: "" },
    { image: "/medias/clientes/cliente-3.jpg", couleur: "Brun et gris", nom: "" },
    { image: "/medias/clientes/cliente-4.jpg", couleur: "Bleu", nom: "" },
    { image: "/medias/clientes/cliente-5.jpg", couleur: "Vert", nom: "" },
    { image: "/medias/clientes/cliente-6.jpg", couleur: "Rose et rouge", nom: "" },
    { image: "/medias/clientes/cliente-7.jpg", couleur: "Bleu", nom: "" },
    { image: "/medias/clientes/cliente-8.jpg", couleur: "Blanc", nom: "" },
    { image: "/medias/clientes/cliente-9.jpg", couleur: "Vert", nom: "" },
    { image: "/medias/clientes/cliente-10.jpg", couleur: "Rose et rouge", nom: "" },
    { image: "/medias/clientes/cliente-11.jpg", couleur: "Bleu", nom: "" },
    { image: "/medias/clientes/cliente-12.jpg", couleur: "Blanc", nom: "" },
    { image: "/medias/clientes/cliente-13.jpg", couleur: "Brun et gris", nom: "" },
    { image: "/medias/clientes/cliente-14.jpg", couleur: "Bleu", nom: "" },
    { image: "/medias/clientes/cliente-15.jpg", couleur: "Noir", nom: "" },
    { image: "/medias/clientes/cliente-16.jpg", couleur: "Blanc", nom: "" },
    { image: "/medias/clientes/cliente-17.jpg", couleur: "Rose et rouge", nom: "" },
    { image: "/medias/clientes/cliente-18.jpg", couleur: "Vert", nom: "" },
    { image: "/medias/clientes/cliente-19.jpg", couleur: "Blanc", nom: "" },
    { image: "/medias/clientes/cliente-20.jpg", couleur: "Rose et rouge", nom: "" },
    { image: "/medias/clientes/cliente-21.jpg", couleur: "Brun et gris", nom: "" },
    { image: "/medias/clientes/cliente-22.jpg", couleur: "Vert", nom: "" },
    { image: "/medias/clientes/cliente-23.jpg", couleur: "Bleu", nom: "" },
    { image: "/medias/clientes/cliente-24.jpg", couleur: "Noir", nom: "" },
    { image: "/medias/clientes/cliente-25.jpg", couleur: "Blanc", nom: "" },
    { image: "/medias/clientes/cliente-26.jpg", couleur: "Vert", nom: "" },
  ] as Cliente[],

  // Nos vidéos. "video" tourne sans le son dans la page, "film" s'ouvre en grand avec le son.
  videos: [
    { nom: "Vert émeraude", video: "/medias/films/vert.mp4", image: "/medias/films/vert.jpg", film: "/medias/films/film-vert.mp4" },
    { nom: "Blanc", video: "/medias/films/blanc.mp4", image: "/medias/films/blanc.jpg", film: "/medias/films/film-blanc.mp4" },
    { nom: "Grenat", video: "/medias/films/grenat.mp4", image: "/medias/films/grenat.jpg", film: "/medias/films/film-grenat.mp4" },
    { nom: "Brun à fleurs jaunes", video: "/medias/films/fleurs.mp4", image: "/medias/films/fleurs.jpg", film: "/medias/films/film-fleurs.mp4" },
    { nom: "Blanc argent", video: "/medias/films/argent.mp4", image: "/medias/films/argent.jpg", film: "/medias/films/film-argent.mp4" },
    { nom: "Fuchsia", video: "/medias/films/fuchsia.mp4", image: "/medias/films/fuchsia.jpg", film: "/medias/films/film-fuchsia.mp4" },
  ],

  credits: "Vidéos : Tkas Photographie, Mali Photo, kenmakeup5. Photos : Mali Photo, DS Photo, Aminata Photo, Oumar Photo, West Vision",
  concept: "Concept non officiel, imaginé pour MB.",
  auteur: "", // votre nom ou votre marque
};

export const wa = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
