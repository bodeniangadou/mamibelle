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
| `accueil/video-1.mp4` | Ouverture, jouée AVEC LE SON (6 s) | 1080 x 1920 |
| `accueil/video-2.mp4`, `video-3.mp4` | Ouverture, sans le son (5 à 6 s) | 1080 x 1920 |
| `accueil/video-1.jpg` à `video-3.jpg` | L'image avant que la vidéo parte | 1080 x 1920 |
| `evenement/prune-1.jpg`, `bleu-2.jpg`... | « Du début à la fin, c'est MB », les brodés, le défilé et les occasions. Le nombre de photos par tenue se règle dans `site.config.ts` | 900 x 1600, plus une copie `-m.jpg` en 560 x 996 |
| `wousoulan/senteur-1.jpg` à `senteur-3.jpg` | Les produits | 900 x 1200 |
| `clientes/cliente-1.jpg` à `cliente-26.jpg` | Chic clientes : le mur de l'accueil et la galerie. La couleur de chaque photo se règle dans `site.config.ts` | 900 x 1600, plus une copie `-m.jpg` en 560 de large |
| `mamibelle/portrait.jpg` | Le grand portrait de la CEO | 1200 x 2000 |
| `mamibelle/photo-1.jpg` à `photo-3.jpg` | Son histoire | 1000 x 1300 |
| `mamibelle/trophee.jpg` | Le trophée | 1000 x 1000 |
| `videos/video-1.mp4` à `video-4.mp4` | « Vu sur TikTok » et défilé (avec leur `.jpg`) | 720 x 1280 |

Gardez chaque vidéo sous 3 Mo pour que le site reste rapide.

Quand toutes les vraies photos sont en place, mettez `provisoire = false` dans
`src/site.config.ts` : la mention « Photos provisoires » disparaît partout.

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
dans `src/lib`.

## À savoir
- Le son de l'ouverture part tout seul si le navigateur l'autorise, sinon au premier
  toucher : c'est une règle des navigateurs.
- Si le son de la vidéo est une chanson connue, demandez l'autorisation avant une
  vraie mise en ligne.
- `medias/brodes`, `accueil/rideau.jpg`, `accueil/tenue.jpg` et `couture` ne servent plus.
- L'image d'aperçu sur WhatsApp est `public/partage.jpg`. Elle marche une fois le site en
  ligne, quand `adresse` est remplie dans `site.config.ts`.
- Google ne référence pas le site (`robots` dans `src/app/layout.tsx`), car c'est
  un concept non officiel. À enlever si MB l'adopte.
- Les photos portent la marque de leurs photographes : demandez leur accord et celui des
  clientes avant une vraie mise en ligne.
- Vidéo rouge : Tkas Photographie. Polices Marcellus et Jost, licence libre OFL.
- Next.js, Tailwind, GSAP, Lenis.
