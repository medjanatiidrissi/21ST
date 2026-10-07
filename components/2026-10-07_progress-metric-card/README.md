# Progress Metric Card

- **Récupéré le** : 2026-10-07
- **Auteur** : [@makviesainte](https://21st.dev/@makviesainte/components/progress-metric-card)
- **ID 21st (démo)** : 15024
- **Catégories** : Cartes KPI · Graphiques
- **Aperçu** : https://cdn.21st.dev/makviesainte/progress-metric-card/default/preview.1782062854405.png

## Description

Grande carte KPI : un chiffre principal en gros, avec un graphique Recharts en fond (courbe ou barres, au choix). Elle propose un sélecteur de période (7, 14 ou 30 jours), un mode multi-séries, un état de chargement, un état vide et des stats de pic, minimum et moyenne. La couleur s'adapte à la tendance : vert si hausse, rose si baisse, neutre si stable.

## Pourquoi pour tes dashboards

- **Téléphonie** : volume d'appels traités, avec comparaison multi-séries par file ou par site.
- **CA / rentabilité** : chiffre d'affaires cumulé sur 30 jours, avec le pic, le minimum et la moyenne.

## ⚠️ Fichiers manquants

Le composant importe `./metric-chart` (`MetricChart`, `ACCENTS`, `SERIES_COLORS`, `formatCompact` et les types) et `./metric-controls` (`PeriodSelect`, `ViewToggle`). 21st ne renvoie que le fichier principal. Pour les obtenir :

```bash
npx shadcn@latest add "https://21st.dev/r/makviesainte/progress-metric-card?api_key=$API_KEY_21ST"
```

Sinon, il faut les réécrire. Il s'agit d'un graphique Recharts simple et de deux petits contrôles.

## Installation

```bash
npm i recharts lucide-react
```
