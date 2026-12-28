# MB Mamibelle : site complet (concept non officiel)

## 1. Lancer le site
1. Installer Node.js 20.9 ou plus récent : https://nodejs.org
2. Ouvrir ce dossier dans un terminal
3. `npm install`
4. `npm run dev`
5. Ouvrir http://localhost:3000

## 2. Remplacer les photos et vidéos
Tout est dans `public/medias`. **Gardez exactement le même nom de fichier** et le
site se met à jour, sans toucher au code. Format : `.jpg` et `.mp4`.

| Fichier | Où on le voit | Taille conseillée |
|---|---|---|
| `ouverture/dames.mp4`, `dames-mobile.mp4` | L'accroche : les cinq dames sans décor, toutes dans la même vidéo (images en haut, découpe en bas). Pour en changer une, il faut refaire le détourage | 2000 x 1408 et 1500 x 1056, 6 s |
| `ouverture/sons.m4a` | Les sons des cinq dames, à la suite. `debut` et `duree` se règlent dans `site.config.ts` | 45 s |
| `films/pres-*.mp4` | « Le brodé, de tout près », page MB Brodé | 576 x 1024 ou plus, 3 à 5 s |
| `films/vert.mp4`, `blanc.mp4`... | « MB en mouvement » et le défilé, sans le son | 480 x 854, 5 s |
| `films/film-vert.mp4`... | La même vidéo en grand, avec le son, quand on la touche | 576 x 1024, 25 s |
| `tour/tour-1.webp` à `tour-81.webp` | « Faites-la tourner », la tenue à 360° : les images d'une vidéo où la personne fait un tour complet | 504 x 896 |
| `evenement/prune-1.jpg`, `bleu-2.jpg`... | « Du début à la fin, c'est MB » (la cliente du moment) et la fin du catalogue des brodés | 900 x 1600, plus une copie `-m.jpg` en 560 x 996 |
| `wousoulan/senteur-1.jpg` à `senteur-3.jpg` | Les produits | 900 x 1200 |
| `clientes/cliente-1.jpg` à `cliente-26.jpg` | Chic clientes : le mur de l'accueil, la galerie, les brodés, le défilé et les occasions. La couleur de chaque photo se règle dans `site.config.ts` | 900 x 1600, plus une copie `-m.jpg` en 560 de large |
| `mamibelle/portrait.jpg` | Le grand portrait de la CEO | 1200 x 2000 |
| `mamibelle/photo-3.jpg` | Son histoire, avec une vidéo de `videos/` | 1000 x 1300 |
| `mamibelle/trophee.jpg`, `robe-bleue.jpg` | Le trophée et la tenue de la soirée | 1200 de large, plus une copie `-m.jpg` en 640 |

Gardez chaque vidéo sous 3 Mo pour que le site reste rapide.

## 3. Changer les textes
Tout est dans `src/site.config.ts` : slogan, numéro, réseaux, noms des brodés,
marque, type (écrivez `"Voile"` pour un voile), occasions, senteurs, trophée.
Pour ajouter un brodé ou une cliente, ajoutez une ligne dans la liste.

## 4. Changer les couleurs et les polices
En haut de `src/app/globals.css` (thème jour, puis thème nuit).

## 5. Les pages
| Page | Fichier |
|---|---|
| Accueil | `src/app/page.tsx` |
| MB Brodé | `src/app/brode/page.tsx` |
| MB Couture | `src/app/couture/page.tsx` |
| MB Wousoulan | `src/app/wousoulan/page.tsx` |
| Chic clientes | `src/app/clientes/page.tsx` |
| Mamibelle | `src/app/mamibelle/page.tsx` |
| Contact | `src/app/contact/page.tsx` |

Les morceaux de page sont dans `src/composants`, les effets 3D et la fumée
dans `src/lib`. Le drapeau « Autriche » à côté des noms est dans `src/composants/Autriche.tsx`.

## À savoir
- Le son de l'ouverture part tout seul si le navigateur l'autorise, sinon au premier
  toucher : c'est une règle des navigateurs.
- Si le son de la vidéo est une chanson connue, demandez l'autorisation avant une
  vraie mise en ligne.
- `medias/brodes`, `medias/couture` et `medias/accueil` ne servent plus.
- L'image d'aperçu sur WhatsApp est `public/partage.jpg`. Elle marche une fois le site en
  ligne, quand `adresse` est remplie dans `site.config.ts`.
- Google ne référence pas le site (`robots` dans `src/app/layout.tsx`), car c'est
  un concept non officiel. À enlever si MB l'adopte.
- Chaque vidéo `.mp4` a sa première image à côté, en `.jpg`, avec le même nom.
- Polices Marcellus et Jost, licence libre OFL.
- Next.js, Tailwind, GSAP, Lenis.
