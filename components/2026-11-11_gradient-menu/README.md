# Gradient Menu

- **Date** : 2026-11-11
- **Auteur** : minhxthanh — https://21st.dev/@minhxthanh/components/gradient-menu
- **ID** : 2208
- **Catégorie** : navigation
- **Type** : icon-menu
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/user_2uZPYwRKdEOMrOL0qhU6KNaMNK0/gradient-menu/default/preview.1786737486075.png
- **Vidéo** : https://cdn.21st.dev/user_2uZPYwRKdEOMrOL0qhU6KNaMNK0/gradient-menu/default/video.1786737502855.mp4

## Description
Rangée de boutons ronds (icônes react-icons/io5). Au survol, chaque pastille s'élargit en pilule, se remplit d'un dégradé propre à l'entrée et affiche son libellé en blanc, avec une ombre lumineuse floue de la même couleur.

## Animations présentes
- Élargissement de la pastille (60 px → 180 px, transition 500 ms)
- Fondu du dégradé de fond au survol
- Halo flou coloré (blur 15 px) qui apparaît sous la pilule
- Icône qui rétrécit (scale 0) puis libellé qui grandit (scale 0 → 1, délai 150 ms)

## Palette de couleurs
Un dégradé par entrée : violet → magenta (#a955ff → #ea51ff), bleu ciel → bleu (#56CCF2 → #2F80ED), orange → corail (#FF9966 → #FF5E62), vert → turquoise (#80FF72 → #7EE8FA), rose → fuchsia (#ffa9c6 → #f434e2). Pastilles blanches au repos.

## Pourquoi pour tes dashboards
- Barre d'accès rapide aux vues : Temps réel (file d'attente), QS / abandons, Agents (dispo, occupation), CA, Marge. Chaque vue a sa couleur, ce qui aide le superviseur à se repérer sur un écran mural.
- Les couleurs peuvent suivre un code métier : vert = productivité, orange = alertes d'abandon, violet = finance.

## Justification anti-redondance
Le type `icon-menu` est nouveau. Il est proche de Glow Menu (`menu-bar`, 2026-11-09) par l'idée « menu coloré au survol », mais le mécanisme diffère : pastilles qui s'élargissent en pilule dégradée avec libellé, sans flip 3D ni barre unique.

## Rotation
Rang 1 (sidebar) sauté : aucune sidebar colorée trouvée (les sidebars animées de 21st.dev sont monochromes, déjà rejetées les 07 et 09/11). Ce composant couvre le rang 3 (menu animé).

## Dépendances npm
`react-icons`, Tailwind CSS (valeurs arbitraires `bg-[linear-gradient(...)]`).

## Fichiers locaux manquants
Aucun fichier local `./xxx`. Le demo importe `@/components/ui/gradient-menu` (soit `component.tsx`). La classe `bg-dark` n'existe pas par défaut dans Tailwind : à définir dans le thème ou à remplacer. En TypeScript strict, l'objet `style` avec variables CSS (`--gradient-from`) peut demander un cast `as React.CSSProperties`.
