# Bump Chart

- **Date** : 2026-11-19
- **Auteur** : starc007 (beui.dev) — https://21st.dev/@starc007/components/bump-chart
- **ID** : 29017
- **Catégorie** : charts
- **Type** : bump-chart
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/starc007/bump-chart/default/preview.1790031486503-3662b459-367d-4cd8-ae54-44f85fe96e26.png
- **Vidéo** : https://cdn.21st.dev/starc007/bump-chart/default/video.1790031486503-3662b459-367d-4cd8-ae54-44f85fe96e26.mp4

## Description
Graphique « bump » (classement dans le temps) : chaque série est une courbe qui relie son rang période après période, pour voir qui monte et qui descend. Points de rang interactifs, infobulles au survol, légende cliquable qui met une série en avant (les autres s'estompent). Composable : `<BumpChart>` fournit le contexte, `<BumpChartPlot />` et `<BumpChartLegend />` peuvent être réarrangés librement.

## Animations présentes
D'après la description et la vidéo de démo (le code animé est dans les sous-fichiers non fournis, voir plus bas) :
- Courbes qui se dessinent à l'apparition
- Points de rang qui réagissent au survol + infobulle
- Mise en avant animée d'une série depuis la légende (atténuation des autres)

## Palette de couleurs
Une couleur distincte par série (5 séries dans la démo), sur la base des tokens de graphique shadcn (`--chart-1` à `--chart-5`). À brancher sur une palette vive (violet, cyan, rose, ambre, vert) pour l'ambiance colorée. La palette exacte n'a pas pu être vérifiée : elle est définie dans `bump-chart-utils/plot`, absent du code récupéré.

## Pourquoi pour tes dashboards
- **Classement des agents / équipes** semaine après semaine (productivité, QS, taux de transfert) : on voit immédiatement les remontées et les décrochages.
- **Classement des sites ou des files d'attente** par taux d'abandon ou délai moyen d'attente sur 6 mois.
- **Top clients / activités par chiffre d'affaires ou marge** mois après mois : les clients qui gagnent ou perdent des places ressortent tout de suite.
- Type de graphique encore absent de la bibliothèque (rang 6 « graphique spécialisé »).

## Proximité Vitrea
**Faible** : graphique de classement multicolore sans carte en verre ni série en pointillés. Il garde l'esprit Vitrea (courbes qui se dessinent, légende interactive) s'il est posé dans une carte glass sur fond sombre.

## Rotation et anti-redondance
Jour impair, rang 6 de la rotation (graphique spécialisé non encore présent). Le rang 6 n'avait pas été couvert depuis le 03/11 (sankey). Type `bump-chart` absent de l'index. Ambiance du jour : `glass` (la moins représentée), mais aucun graphique spécialisé en glassmorphism n'a été trouvé, donc classé `colore`.

## Dépendances npm
- `@radix-ui/react-tooltip`, `@radix-ui/react-slot`, `class-variance-authority` (via les dépendances de registre shadcn `button` et `tooltip`)
- `@/lib/utils` (`cn`, shadcn standard)

## Fichiers locaux manquants ⚠️
`component.tsx` n'est qu'un point d'entrée. Le récupéré ne contient **pas** :
- `@/components/ui/bump-chart-utils/context` (`BumpChartContext`, `useBumpChartModel`, `useBumpChart`, `BumpChartProps`)
- `@/components/ui/bump-chart-utils/legend` (`BumpChartLegend`)
- `@/components/ui/bump-chart-utils/plot` (`BumpChartPlot`)
- `./bump-chart/model` (type `BumpSeries`)

Pour les obtenir : `npx shadcn@latest add "https://21st.dev/r/starc007/bump-chart?api_key=$API_KEY_21ST"` (avec ta clé), ou la source sur beui.dev/charts/bump-chart.
