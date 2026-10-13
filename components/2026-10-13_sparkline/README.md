# Sparkline

- **Date de récupération** : 2026-10-13
- **Auteur** : [@appica-dev](https://21st.dev/@appica-dev/components/sparkline)
- **Id 21st.dev** : 34508
- **Catégories** : `kpi`, `charts`
- **Aperçu** : https://cdn.21st.dev/appica-dev/sparkline/default/preview.1790806738139-8b81dc7f-a8ef-4d5e-b61f-1af42983086e.png

## Description

Mini-graphique en ligne, aire ou colonnes pour montrer une tendance d'un coup d'œil dans une carte KPI, une ligne de tableau ou un en-tête de dashboard. Tooltip au survol optionnel, valeur et libellé qui suivent le point survolé (`SparklineValue`, `SparklineLabel`), formatage via `Intl.NumberFormat`, support RTL.

## Pourquoi pour tes dashboards

- **Téléphonie** : tendance de la QS, du taux d'abandon ou de l'occupation sur les 24 dernières heures ou les 7 derniers jours, directement dans la carte KPI ; mini-courbe par agent ou par campagne dans un tableau de productivité ; colonnes du volume d'appels entrants par heure.
- **CA / rentabilité** : évolution du CA, de la marge ou des coûts par client dans une ligne de tableau ; variante `area` avec `baseline` pour voir les mois sous l'objectif.

## Dépendances npm

Aucune dépendance externe (React uniquement).

## Fichiers locaux importés mais absents

- `@/components/ui/sparkline-utils/cn` (utilitaire `cn`)
- `@/components/ui/sparkline-utils/use-direction` (hook `useDirection`)

Ils sont à recréer ou à installer via `npx shadcn@latest add "https://21st.dev/r/appica-dev/sparkline"`. Le composant utilise aussi des tokens Tailwind personnalisés (`foreground-intense`, `foreground-muted`, `background-strong`, `border-overlay`, `rounded-2xs`, `rounded-3xs`).
