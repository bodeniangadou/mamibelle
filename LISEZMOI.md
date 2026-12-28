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
| `films/ouverture-rouge.mp4`, `ouverture-blanc.mp4`... | L'ouverture : 5 vidéos | 576 x 1024 ou plus, 4 à 6 s |
| `ouverture/sons.m4a` | Les sons des 5 vidéos, à la suite. `debut` et `duree` se règlent dans `site.config.ts` | 45 s |
| `films/pres-*.mp4` | « Le brodé, de tout près », page MB Brodé | 576 x 1024 ou plus, 3 à 5 s |
| `films/vert.mp4`, `blanc.mp4`... | « MB en mouvement » et le défilé, sans le son | 480 x 854, 5 s |
| `films/film-vert.mp4`... | La même vidéo en grand, avec le son, quand on la touche | 576 x 1024, 25 s |
| `evenement/prune-1.jpg`, `bleu-2.jpg`... | « Du début à la fin, c'est MB » (la cliente du moment) et la fin du catalogue des brodés | 900 x 1600, plus une copie `-m.jpg` en 560 x 996 |
| `wousoulan/senteur-1.jpg` à `senteur-3.jpg` | Les produits | 900 x 1200 |
| `clientes/cliente-1.jpg` à `cliente-26.jpg` | Chic clientes : le mur de l'accueil, la galerie, les brodés, le défilé et les occasions. La couleur de chaque photo se règle dans `site.config.ts` | 900 x 1600, plus une copie `-m.jpg` en 560 de large |
| `mamibelle/portrait-vert.jpg` | Le grand portrait de la CEO | 1200 x 2000 |
| `mamibelle/photo-rose.jpg`, `portrait.jpg`, `photo-3.jpg` | La page de son histoire, avec une vidéo de `videos/`. Leur forme se règle dans `site.config.ts` | 900 de large |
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
| Disponible maintenant | `src/app/disponible/page.tsx` |
| Mes arrivages (page privée) | `src/app/gestion/page.tsx` |

Les morceaux de page sont dans `src/composants`, les effets 3D et la fumée
dans `src/lib`. Le drapeau « Autriche », à côté du titre « MB Brodé » de l'accueil, est dans `src/composants/Autriche.tsx`.

## 6. « Disponible maintenant » : la page privée de Mamibelle
Adresse : **/gestion** à la fin de l'adresse du site. Elle n'est dans aucun menu et demande un mot de passe.
On y ajoute des photos depuis le téléphone, avec un nom et un prix si on veut, puis on choisit :
**Nouveau**, **Disponible** ou **Vendu** (la photo quitte le site mais reste dans la page privée).
Tant qu'il n'y a aucune photo, la section n'apparaît pas sur l'accueil.

À brancher une seule fois, si le site est chez Vercel :
1. Projet > **Storage** > créer un **Blob**, en accès **Public**, et le relier au projet.
2. Projet > **Settings > Environment Variables** : ajouter `MOT_DE_PASSE`, 10 caractères au moins.
3. Projet > **Deployments** > **Redeploy**.

Sur l'ordinateur, le mot de passe est dans `.env.local` et les photos vont dans `donnees/`. Ces deux-là
ne partent pas sur GitHub : les photos d'essai de l'ordinateur ne vont donc pas sur le site en ligne.
Pour changer le mot de passe, changer `MOT_DE_PASSE` puis redéployer : tous les téléphones sont déconnectés.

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
