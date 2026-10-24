# Analytics Bento

- **Récupéré le** : 2026-10-24
- **Auteur** : [@romanvasnev](https://21st.dev/@romanvasnev/components/analytics-bento)
- **ID 21st (démo)** : 40334
- **Catégories** : dashboard · KPI · graphiques
- **Type** : dashboard (dashboard complet, bento de 4 cartes)
- **Style** : colore (dégradés cyan / violet / ambre / rose, treemap multicolore)
- **Aperçu** : https://cdn.21st.dev/romanvasnev/analytics-bento/default/preview.1792613985756-20fdc569-e8ad-4502-980f-a20da69c357c.png
- **Vidéo** : https://cdn.21st.dev/user_3K39GYcPPfHdBsR0GrmoW5VHh9S/analytics-bento/default/video.1792614146942.mp4

## Description

Bloc bento d'analytics : courbe de chiffre d'affaires avec curseur de survol, vagues bureau vs mobile par heure (semaine courante et semaines précédentes), treemap des ventes par catégorie qui se réorganise selon la période (hebdo / mensuel / annuel), radar de saisonnalité avec bascule d'année. Infobulles en direct, compteurs, modes clair et sombre. SVG pur, sans bibliothèque de graphiques.

## Animations présentes

- Entrée en cascade des 4 cartes (fondu + translation)
- Compteurs qui défilent (CA, sessions, totaux de période, statistiques)
- Courbe de CA qui se dessine avec dégradé et masque
- Vagues de sessions qui poussent puis « respirent » en continu
- Treemap dont les tuiles se déplacent / redimensionnent à chaque changement de période, valeurs qui défilent
- Radar qui se transforme en douceur d'une année à l'autre, pastille segmentée glissante
- Respecte `prefers-reduced-motion`

## Palette de couleurs

Courbe CA vert émeraude (cyan → vert en sombre), sessions cyan `#22D3EE` → indigo `#3c2cff` et ambre `#FFB800` → rose `#FF3DA5`, treemap lime `#7CFF5B`, violet `#8B3DFF`, ambre `#FFB800`, orange `#FF5A1F`, gris.

## Pourquoi pour tes dashboards

- **Téléphonie** : les vagues par heure deviennent le volume d'appels reçus vs traités (ou appels entrants vs sortants) avec comparaison aux semaines précédentes, idéal pour repérer les pics et le sous-dimensionnement par tranche horaire ; le radar donne la saisonnalité mensuelle de la QS ou des abandons.
- **CA / rentabilité** : courbe du CA sur 30 jours, treemap de la répartition du CA par client ou activité (hebdo / mensuel / annuel), radar de saisonnalité du CA, tableau par site en bas de carte.

## Fichiers manquants

Aucun fichier local `./xxx` manquant. La démo importe `@/components/ui/analytics-bento` (c'est `component.tsx` une fois installé). Le composant affiche un badge « by vasnev.art » (désactivable avec `credit={false}`) et la démo charge les polices Geist via Google Fonts.

## Dépendances

Aucune dépendance npm (React + Tailwind uniquement).

## Installation

```bash
npx shadcn@latest add "https://21st.dev/r/romanvasnev/analytics-bento?api_key=$API_KEY_21ST"
```
