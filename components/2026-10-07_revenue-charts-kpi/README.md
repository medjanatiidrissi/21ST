# Charts & KPI Cards

- **Récupéré le** : 2026-10-07
- **Auteur** : [@uvain](https://21st.dev/@uvain/components/revenue-charts-kpi)
- **ID 21st (démo)** : 33507
- **Catégories** : Cartes KPI · Graphiques
- **Aperçu** : https://cdn.21st.dev/uvain/revenue-charts-kpi/default/preview.1790667019181-592211b0-3aa6-4cb6-9c28-cd62c5494a2b.jpg

## Description

Kit de dashboard « chiffre d'affaires » : cartes KPI qui savent si la hausse est bonne ou mauvaise (`good="up" | "down"`), courbe en aires, barres comparées et donut, sur Recharts. Chaque graphique a une description texte et un tableau de données caché pour l'accessibilité. Les couleurs suivent les tokens `--chart-1` à `--chart-5`.

Pièces exportées : `ChartCard`, `AreaTrend`, `BarCompare`, `DonutBreakdown`, `Sparkline`, `KpiCard`.

## Pourquoi pour tes dashboards

- **Rentabilité / CA** : `AreaTrend` pour l'évolution du CA, `DonutBreakdown` pour la répartition par client ou activité, `KpiCard` pour la marge et le CA mensuel.
- **Téléphonie** : `KpiCard` avec `good="down"` pour le taux d'abandon et le temps d'attente (la baisse s'affiche en vert), `good="up"` pour la qualité de service (QS) et la productivité.
- `BarCompare` pour comparer les volumes d'appels par file ou par site.

## Installation

```bash
npm i recharts lucide-react
# copier component.tsx dans components/ui/revenue-charts-kpi.tsx
```

Nécessite shadcn/ui (`cn` dans `@/lib/utils`) et Tailwind.
