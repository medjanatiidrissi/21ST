# Radial Chart

- **Récupéré le** : 2026-10-09
- **Auteur** : [@arihantcodes_1f7b8c4d](https://21st.dev/@arihantcodes_1f7b8c4d/components/radial-chart)
- **ID 21st (démo)** : 28963
- **Catégories** : Graphiques
- **Aperçu** : https://cdn.21st.dev/arihantcodes_1f7b8c4d/radial-chart/default/preview.1790026226341-f4a1ff63-456c-429d-90d1-82f56761ea03.png

## Description

Graphique à barres radiales (Recharts) pour visualiser des parts ou des progressions par catégorie, en cercle complet ou en demi-cercle. Légende interactive, survol qui met en avant une série, option de halo lumineux, état de chargement.

## Pourquoi pour tes dashboards

- **Téléphonie** : taux d'occupation, de disponibilité ou atteinte de l'objectif de QS par plateau / par file, en demi-cercle façon jauge.
- **CA / rentabilité** : répartition du CA ou de la marge par client ou activité, avec progression vers l'objectif.

## ⚠️ Fichiers manquants

Le composant importe `@/components/ui/radial-chart-utils/chart-kit` (`BROWSER_SHARE`, `CHART_COLORS`, `ChartFrame`, `ChartGlowFilter`, `ChartLegend`, `ChartLoadingBars`, `ChartPlotSurface`, `ChartTooltipContent`, `HOVER_TRANSITION`, `markOpacity`, `useChartId`, `useChartMotion`) et `@/lib/utils` (`cn`). Le kit de graphiques n'est pas fourni par 21st dans la réponse :

```bash
npx shadcn@latest add "https://21st.dev/r/arihantcodes_1f7b8c4d/radial-chart?api_key=$API_KEY_21ST"
```

La variable CSS `--spectrum-chart-surface` est aussi utilisée.

## Installation

```bash
npm i recharts clsx tailwind-merge
```
