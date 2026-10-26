# Bento Dashboard

- **Date de récupération** : 2026-10-26
- **Auteur** : [@daiwiikharihar](https://21st.dev/@daiwiikharihar/components/bento-dashboard)
- **Id** : 9758
- **Catégorie** : dashboard · charts
- **Type** : bento-dashboard
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/user_332oxzW8MyPod4IDIdKq9rbPYuk/bento-dashboard/default/preview.1787862280504.png
- **Vidéo** : https://cdn.21st.dev/user_332oxzW8MyPod4IDIdKq9rbPYuk/bento-dashboard/default/video.1787862617024.mp4

## Description

Page de dashboard « bento » néo-brutaliste : un graphique en barres (trafic hebdomadaire), un radar de santé système et un grand donut de charge, avec bordures épaisses et ombres décalées. Mode clair et sombre.

## Animations présentes

- Barres qui poussent en ressort (framer-motion), décalées de 0,1 s, avec zoom et infobulle de valeur au survol
- Polygone du radar qui apparaît en ressort ; points qui grossissent et se colorent au survol, lignes de légende qui glissent
- Donut qui tourne et grossit à l'apparition ; la part survolée sort et s'agrandit, les autres s'estompent, le centre affiche la valeur survolée

## Palette de couleurs

Rouge `red-400` / `#f87171`, vert `#4ade80`, bleu `#60a5fa`, jaune `#fbbf24`, violet `#a78bfa` sur fond zinc avec contours noirs (blancs en sombre).

## Pourquoi pour tes dashboards

- **Téléphonie** : le donut devient la répartition des motifs d'appel ou des statuts d'agents (dispo, en appel, pause, post-appel) ; les barres, le volume d'appels par jour ; le radar, les KPIs de qualité (QS, abandon, occupation, productivité, dispo).
- **CA** : donut de répartition du CA par client ou activité ; barres du CA par jour ; radar de la rentabilité (marge, coûts, objectifs).
- Ce n'est pas un dashboard avec navigation ni tableau : c'est une page de graphiques à compléter avec une sidebar et des KPIs.

## Justification du type

Le type générique `dashboard` est déjà présent 3 fois dans `index.json` (bloqué par le §3). Le type `bento-dashboard` est utilisé pour sa mise en page bento et son style néo-brutaliste, radicalement différents des exemplaires existants.

## Dépendances npm

`framer-motion`, `react`, Tailwind CSS ; utilitaire `cn` de `@/lib/utils`.

## Fichiers locaux manquants

`@/lib/utils` (`cn`, fourni par shadcn/ui dans le projet cible). `demo.tsx` importe `@/components/ui/bento-dashboard` (alias à adapter).
