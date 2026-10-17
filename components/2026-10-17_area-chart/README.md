# Area Chart

- **Récupéré le** : 2026-10-17
- **Auteur** : [@arihantcodes_1f7b8c4d](https://21st.dev/@arihantcodes_1f7b8c4d/components/area-chart)
- **ID 21st (démo)** : 30140
- **Catégories** : Graphiques
- **Aperçu** : https://cdn.21st.dev/arihantcodes_1f7b8c4d/area-chart/default/preview.1790164464423-012e1afc-b773-4efd-9cb3-1a62f2065c46.png

## Description

Graphique en aires animé (Recharts) pour séries temporelles, avec deux séries, des remplissages en dégradé, hachuré, pointillé ou plein, un mode empilé ou 100 %, plusieurs types de courbes, un trait pointillé animé, un effet de lueur, un état de chargement, une légende et une infobulle.

## Pourquoi pour tes dashboards

- **Téléphonie** : volume d'appels reçus vs traités par heure ou par jour, en empilé pour voir la part des abandons.
- **CA / rentabilité** : CA vs coûts mensuels, ou répartition empilée à 100 % du CA par activité.

## ⚠️ Fichiers manquants

Le composant importe `@/components/ui/area-chart-utils/chart-kit` (`AreaFillDefs`, `ChartFrame`, `ChartLegend`, `ChartTooltipContent`, `SERIES`, `MONTHLY_TRAFFIC`, etc.) et `@/lib/utils` (`cn`). 21st ne renvoie que le fichier principal. Pour les obtenir :

```bash
npx shadcn@latest add "https://21st.dev/r/arihantcodes_1f7b8c4d/area-chart?api_key=$API_KEY_21ST"
```

Les séries (`desktop`, `mobile`) et la clé `month` sont codées en dur dans le kit : à adapter pour tes données.

## Installation

```bash
npm i recharts
```
