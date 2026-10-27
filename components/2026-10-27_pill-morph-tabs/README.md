# Pill Morph Tabs

- **Date de récupération** : 2026-10-27
- **Auteur** : [@ruixen.ui](https://21st.dev/@ruixen.ui/components/pill-morph-tabs)
- **Id** : 7878
- **Catégorie** : navigation
- **Type** : tabs
- **Style** : glass
- **Aperçu** : https://cdn.21st.dev/ruixen.ui/pill-morph-tabs/default/preview.1758452335441.png
- **Vidéo** : https://cdn.21st.dev/ruixen.ui/pill-morph-tabs/default/video.1758452335441.mp4
- **Proximité Vitrea** : moyenne. Barre d'onglets en pilule avec onglet actif surligné qui glisse, fond verre dépoli et lueur dégradée ; mais ni fond sombre à bulles ni cartes en verre.

## Description

Onglets en pilule (shadcn Tabs / Radix) dans un conteneur en verre dépoli. La pilule active glisse d'un onglet à l'autre avec un ressort et s'étire brièvement pendant la transition.

## Animations présentes

- Pilule active qui glisse et se redimensionne (framer-motion, ressort `stiffness 300 / damping 28`)
- Étirement vertical (×1.06) et arrondi qui change pendant 300 ms à chaque changement d'onglet
- Halo flou dégradé qui suit la pilule
- Transition de couleur du texte au survol

## Palette de couleurs

Dégradé violet `#7c3aed` vers cyan `#06b6d4` (pilule et halo), texte blanc sur l'onglet actif, fond verre blanc à faible opacité avec `backdrop-blur`.

## Pourquoi pour tes dashboards

- **Téléphonie** : bascule de période ou de vue (Temps réel / Journée / Semaine / Mois) pour les KPIs QS, abandons, occupation.
- **CA** : onglets CA / Marge / Coûts / Objectifs au-dessus d'un graphique.
- Le halo violet-cyan donne un accent coloré sur les fonds sombres.

## Dépendances npm

`framer-motion`, `@radix-ui/react-tabs`, `react`, Tailwind CSS (+ `cn` de shadcn).

## Fichiers locaux manquants

`@/components/ui/tabs` (shadcn Tabs, fourni par le registre 21st.dev mais non copié ici) et `@/lib/utils` (`cn`). `demo.tsx` importe `@/components/ui/pill-morph-tabs` (alias du projet cible, à adapter).

## Remarque

Un seul composant récupéré aujourd'hui : le quota gratuit n'offrait plus qu'une récupération (`freeRetrievalsRemaining` = 1 au lieu de 2).
