# Pipeline Sankey Chart

- **Date** : 2026-11-03
- **Auteur** : [@LegionWebDev](https://21st.dev/@LegionWebDev/components/pipeline-echarts-sankey-chart)
- **Id** : 30455
- **Catégorie** : Graphiques (rang 6 de la rotation : graphique spécialisé)
- **Type** : `sankey`
- **Style** : colore (dégradés bleu → violet → rouge)
- **Aperçu** : https://cdn.21st.dev/LegionWebDev/pipeline-echarts-sankey-chart/default/preview.1790192194451-1d08b6d1-f8a2-484f-8660-6a23c9755cbe.png
- **Vidéo** : https://cdn.21st.dev/LegionWebDev/pipeline-echarts-sankey-chart/default/video.1790192194451-1d08b6d1-f8a2-484f-8660-6a23c9755cbe.mp4

## Description

Diagramme de Sankey (Apache ECharts) : 4 sources de revenus convergent dans un hub central puis se redistribuent vers 4 postes de dépense, avec le total affiché au centre.

## Animations présentes

- Animation d'entrée ECharts : nœuds et flux se déploient à l'apparition.
- Mise en évidence des flux au survol et infobulle « frosted glass ».
- Liens en dégradé (`Link variant="gradient"`).

## Palette de couleurs

Bleus (`#1d4ed8` / `#3b82f6`, `#2563eb` / `#60a5fa`), indigos (`#4338ca` / `#6366f1`, `#4f46e5` / `#818cf8`), violet central (`#6d28d9` / `#8b5cf6`), puis rose / orange / rouge (`#be123c`, `#c2410c`, `#9f1239`, `#b91c1c` et leurs variantes sombres).

## Pourquoi pour tes dashboards

- **CA / rentabilité** : visualiser d'où vient le chiffre d'affaires (par client ou activité) et où il part (coûts, marge, réserve), avec le total au centre.
- **Téléphonie** : flux d'appels entrants → traités / abandonnés / transférés, ou répartition des appels par file puis par issue.

## Dépendances npm

`echarts` (via l'utilitaire du composant), `react`, `tailwindcss`.

## Fichiers locaux manquants

`@/components/ui/pipeline-echarts-sankey-chart-utils/echarts-sankey-chart` (wrapper `EChartsSankeyChart`) n'est pas inclus dans le code récupéré : à installer via la commande 21st.dev du composant.

Note : `videoUrl` présent, mais il s'agit du seul composant de ce type (`sankey`) dans la bibliothèque.
