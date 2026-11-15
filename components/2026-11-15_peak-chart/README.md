# Peak Chart

- **Date** : 2026-11-15
- **Auteur** : louisstudios — https://21st.dev/@louisstudios/components/peak-chart
- **ID** : 44670
- **Catégorie** : kpi, charts
- **Type** : glow-stat-chart
- **Style** : neon
- **Aperçu** : https://cdn.21st.dev/user_33BVOicUp8BXVinjTnIXzbdQeeR/peak-chart/default/preview.1794521566618.webp
- **Vidéo** : https://cdn.21st.dev/user_33BVOicUp8BXVinjTnIXzbdQeeR/peak-chart/default/video.1794521533505.mp4

## Description
Carte KPI verticale sombre, éclairée de l'intérieur par un champ lumineux bleu néon peint sur canvas (bordure intérieure lumineuse, halo qui déborde sur le fond, grain). Une courbe se dessine de gauche à droite, un point lumineux vient se poser sur le pic avec une onde de pulsation, puis le chiffre principal défile depuis zéro avec une petite flèche de tendance verte / rouge. Survol : le point suit le pointeur avec une bulle de lecture en verre (valeur + libellé). Menu déroulant de période (Weekly / Monthly / Yearly) qui fait « morpher » la courbe. La couleur d'accent est paramétrable (`accent`) : tout le canvas est re-teinté.

## Animations présentes
- Apparition de la grille, puis tracé de la courbe avec une « tête de comète » lumineuse (2,1 s)
- Point qui suit la pointe du tracé, rebond (`backOut`) et onde pulsée en arrivant sur le pic
- Compteur du chiffre principal (0 → valeur) avec glissé + flou à l'entrée ; flèche de tendance qui pop
- Respiration lente du halo lumineux au repos ; mode `loop` (cycle complet tracé / effacement)
- Morphing de la courbe au changement de période ou de données (0,75 s), re-tween du chiffre
- Point + bulle de lecture qui suivent le pointeur ; menu de période en verre avec ouverture animée
- Démarrage au scroll (IntersectionObserver), respect de `prefers-reduced-motion`

## Palette de couleurs
- Champ lumineux : bleu électrique #1678ff, rims #2667ff / #467dff / reflet glacier #c2ffff, halo #0e50ff
- Courbe #6496e2, point en dégradé #2680ff → #75aafa → #d0e4fd, glow #287dff, pulsation #78afff
- Fond : bleu nuit presque noir #08101a ; grille #5a87e1
- Tendance : vert #93cfa2 (hausse), rouge #f08a8a (baisse)
- Démo : 2e carte en vert menthe néon (`accent="#2ec99a"`) → une couleur par KPI possible

## Pourquoi pour tes dashboards
- **KPI vedette du plateau** : « Qualité de service 92 % », « Appels traités 12,4k », « Pic d'appels du jour » (le point se pose automatiquement sur l'heure de pointe).
- **CA et rentabilité** : « CA mensuel » avec la courbe des jours, « Marge » avec flèche verte/rouge, période Hebdo / Mensuel / Annuel via le menu.
- Un `accent` par famille : bleu = volumes, vert = CA / marge, orange ou rouge = abandons (hue-rotate du canvas).
- Idéal pour un écran mural : grosse valeur lisible et effet néon qui attire l'œil.

## Rotation et anti-redondance
Rang 4 (carte KPI animée : compteur qui défile, glow). Le type `kpi-card` étant bloqué (3 exemplaires), ce composant est classé sous un nouveau type `glow-stat-chart` : carte KPI + courbe intégrée rendue en canvas néon, style radicalement différent des `kpi-card` existants (tous `sobre`, shadcn par défaut).

## Dépendances npm
Aucune : React uniquement (canvas 2D, pas de librairie d'animation ni de graphique).

## Fichiers locaux manquants
Aucun fichier `./xxx`. Le demo importe `@/components/ui/peak-chart` (soit `component.tsx`). Le demo utilise la classe Tailwind `bg-background` (thème shadcn) ; le composant lui-même est en styles inline.
