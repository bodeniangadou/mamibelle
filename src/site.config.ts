/* ============================================================
   TOUT SE CHANGE ICI : textes, numéro, réseaux, photos.
   Une valeur vide ("" ou []) cache automatiquement sa partie.
   Pour une photo : remplacez le fichier dans public/medias en
   gardant le même nom, sans rien toucher ici.
   ============================================================ */

/** Mettez false quand vos vraies photos sont en place :
    la petite mention « Photos provisoires » disparaît partout. */
export const provisoire = true;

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

const e = "/medias/evenement/";
// Les photos d'une tenue : medias/evenement/nom-1.jpg, nom-2.jpg... (900 x 1600),
// leur copie légère nom-1-m.jpg... (560 x 996) et nom-mini.jpg (144 x 256)
const serie = (nom: string, combien: number) => ({
  photos: Array.from({ length: combien }, (_, i) => `/medias/evenement/${nom}-${i + 1}.jpg`),
  mini: `/medias/evenement/${nom}-mini.jpg`,
});

export const brodes: Brode[] = [
  { nom: "Prune et noir", ...serie("prune", 5), couleur: "Prune", teinte: "#7a1246", marque: "", type: "" },
  { nom: "Blanc", ...serie("blanc", 9), couleur: "Blanc", teinte: "#f1ede4", marque: "", type: "" },
  { nom: "Vert émeraude", ...serie("emeraude", 5), couleur: "Vert", teinte: "#125a58", marque: "", type: "" },
  { nom: "Grenat", ...serie("grenat", 4), couleur: "Rouge", teinte: "#6d1020", marque: "", type: "" },
  { nom: "Bleu nuit", ...serie("bleu", 5), couleur: "Bleu", teinte: "#17224f", marque: "", type: "" },
  { nom: "Turquoise", ...serie("turquoise", 1), couleur: "Bleu", teinte: "#12999a", marque: "HKG", type: "" },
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

  // Messages WhatsApp déjà écrits
  messages: {
    general: "Bonjour MB, je viens de voir votre site. J’aimerais avoir des informations.",
    brode: (nom: string) => `Bonjour MB, je suis intéressée par le brodé « ${nom} ». Est-il disponible ?`,
    coudre: (nom: string) => `Bonjour MB Couture, j’aimerais faire coudre une tenue dans le brodé « ${nom} ».`,
    couture: "Bonjour MB Couture, j’aimerais prendre rendez-vous pour une tenue sur mesure.",
    tenue: (nom: string) => `Bonjour MB, j’ai vu la tenue « ${nom} » sur votre site. J’aimerais la même pour mon événement.`,
    wousoulan: "Bonjour MB Wousoulan, j’aimerais commander. Quelles senteurs avez-vous ?",
    senteur: (nom: string) => `Bonjour MB Wousoulan, je suis intéressée par : ${nom}.`,
    cliente: (n: number, couleur: string) => `Bonjour MB, j’ai vu la photo ${n} de vos chic clientes (couleur : ${couleur.toLowerCase()}). J’aimerais la même tenue.`,
    photo: "Bonjour MB, je vous envoie ma photo en tenue MB pour la galerie des chic clientes.",
  },

  // L'ouverture. La 1re vidéo est la seule jouée avec le son.
  ouverture: [
    { video: "/medias/accueil/video-1.mp4", image: "/medias/accueil/video-1.jpg", nom: "Rouge à roses", cadre: "50% 60%", son: true },
    { video: "/medias/accueil/video-2.mp4", image: "/medias/accueil/video-2.jpg", nom: "Fuchsia", cadre: "52% 30%", son: false },
    { video: "/medias/accueil/video-3.mp4", image: "/medias/accueil/video-3.jpg", nom: "Cuivre", cadre: "45% 40%", son: false },
  ],

  // Un seul événement, toutes les tenues dans l'ordre. "fond" est la couleur derrière les photos.
  evenement: {
    titre: "Du début à la fin, c’est MB.",
    texte: "Un seul événement, plusieurs tenues, et un seul choix pour toutes.",
    tenues: [
      { nom: "Prune et noir", fond: "#35091f", ...serie("prune", 5) },
      { nom: "Vert émeraude", fond: "#0a3533", ...serie("emeraude", 5) },
      { nom: "Blanc et or", fond: "#40290a", ...serie("blanc", 9) },
      { nom: "Bleu nuit", fond: "#0d1535", ...serie("bleu", 5) },
      { nom: "Grenat et or", fond: "#430a16", ...serie("grenat", 4) },
      { nom: "Noir", fond: "#151210", ...serie("noir", 3) },
      { nom: "Gris à fleurs", fond: "#2d302b", ...serie("fleurs", 3) },
    ],
  },

  brode: {
    accueil: "Des brodés de luxe HKG, vus comme ils se portent. Trouvez votre couleur.",
    intro: "Des brodés de luxe, choisis pièce par pièce. Trouvez votre couleur, puis demandez le vôtre.",
    reperes: [
      { mot: "HKG", texte: "La marque. Une maison de broderie autrichienne, connue pour ses brodés de luxe." },
      { mot: "Le voile", texte: "Un type de brodé. Il est léger, c’est pour ça qu’on l’appelle voile." },
    ],
  },

  couture: {
    intro: "Vous choisissez le brodé, MB Couture en fait une tenue à vos mesures.",
    // Les tenues du défilé. "video" est facultatif.
    tenues: [
      { image: e + "blanc-3.jpg", video: "", nom: "Blanc et or" },
      { image: e + "emeraude-3.jpg", video: "", nom: "Vert émeraude" },
      { image: e + "noir-3.jpg", video: "", nom: "Noir, le tombé" },
      { image: e + "bleu-4.jpg", video: "", nom: "Bleu nuit" },
      { image: e + "fleurs-1.jpg", video: "", nom: "Gris à fleurs, la traîne" },
      { image: e + "grenat-2.jpg", video: "", nom: "Grenat et or" },
      { image: e + "turquoise-1.jpg", video: "", nom: "Turquoise, grandes manches" },
      { image: e + "prune-1.jpg", video: "", nom: "Prune et noir" },
    ],
    occasions: [
      { nom: "Mariage", image: e + "blanc-1.jpg", texte: "Pour la mariée, ses sœurs et ses amies : une tenue qui se voit de loin et se regarde de près." },
      { nom: "Baptême", image: e + "bleu-1.jpg", texte: "Une coupe élégante et confortable, du matin jusqu’au dernier invité." },
      { nom: "Fête", image: e + "emeraude-1.jpg", texte: "Tabaski, Ramadan ou anniversaire : la tenue neuve que tout le monde attend." },
      { nom: "Soirée", image: e + "noir-1.jpg", texte: "Un corsage travaillé, une traîne, et toute la lumière sur vous." },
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
    portrait: "/medias/mamibelle/portrait.jpg",
    texte: "Derrière MB Brodé, MB Couture et MB Wousoulan, il y a une seule femme et une seule signature : la sienne.",
    histoire: [
      "Mamibelle porte ce qu’elle vend. Sur ses vidéos, on voit le brodé bouger, la coupe tomber, les détails de près.",
      "C’est comme ça que ses clientes l’ont connue, et c’est comme ça qu’elle présente encore chaque nouveauté.",
    ],
    devise: "L’élégance est la seule beauté qui ne se fane jamais",
    abonnes: "164,5K",
    abonnesTexte: "abonnés la suivent sur TikTok",
    photos: ["/medias/mamibelle/photo-1.jpg", "/medias/mamibelle/photo-2.jpg", "/medias/mamibelle/photo-3.jpg"],
  },

  // Écrivez le vrai nom et l'année dès que vous les avez.
  trophee: { nom: "Nom du trophée", annee: "Année", image: "/medias/mamibelle/trophee.jpg" },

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

  // Les vidéos « Vu sur TikTok »
  videos: [1, 2, 3, 4].map((n) => ({
    video: `/medias/videos/video-${n}.mp4`,
    image: `/medias/videos/video-${n}.jpg`,
    lien: "https://www.tiktok.com/@mamibellechoco",
  })),

  credits: "Vidéo rouge : Tkas Photographie. Photos : Mali Photo, DS Photo, Aminata Photo, Oumar Photo, West Vision",
  concept: "Concept non officiel, imaginé pour MB.",
  auteur: "", // votre nom ou votre marque
};

export const wa = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
