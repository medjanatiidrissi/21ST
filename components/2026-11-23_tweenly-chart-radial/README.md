# Tweenly Chart Radial

- **Date** : 2026-11-23
- **Auteur** : mirukullacode — https://21st.dev/@mirukullacode/components/tweenly-chart-radial
- **ID** : 39828
- **Catégorie** : charts, kpi
- **Type** : donut-chart
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/user_registry_mirukullacode_1790945798742/tweenly-chart-radial/default/preview.1792499207781.webp
- **Vidéo** : https://cdn.21st.dev/user_registry_mirukullacode_1790945798742/tweenly-chart-radial/default/video.1792499202514.mp4
- **Licence** : MIT (Manjunath Irukulla)

## Description
Graphique radial polyvalent (donut, camembert ou jauge, selon `innerRadius`, `startAngle` et `endAngle`) construit en SVG avec `motion/react`. Les secteurs ont des bouts arrondis (`cornerRadius`) et sont séparés par un petit espace (`padAngle`). Le total s'affiche au centre, et la légende en tableau donne nom, valeur et pourcentage. Un clic sur une ligne de la légende masque ou réaffiche son secteur, et les autres se redistribuent. Le composant accepte des formats `number`, `currency`…, un thème `dark`/`light`, une couleur d'accent, une `palette` ou une couleur par ligne (`colorKey`).

## Animations présentes
- Les secteurs balaient le cercle l'un après l'autre à l'apparition (`useChartReveal`, déclenché au scroll)
- Le total au centre défile de 0 jusqu'à la valeur (motion value animée)
- Re-répartition animée des angles quand on masque ou réaffiche un secteur depuis la légende (ease personnalisé, 0,6 s)
- Le secteur survolé « explose » vers l'extérieur avec un ressort (stiffness 420, damping 30), ou les autres s'atténuent si `hoverEffect="dim"`
- Le centre passe en fondu + glissement du total à la valeur du secteur survolé (`AnimatePresence`)
- Les étiquettes de pourcentage apparaissent quand le balayage atteint leur secteur
- La légende apparaît en fondu + glissement après le tracé
- Mode immobile (`still`) si l'animation est désactivée

## Palette de couleurs
⚠️ **Par défaut, le composant est presque monochrome** : sans `palette`, il décline une seule couleur d'accent (accent plein, accent assombri via `color-mix`, gris « muted ») avec des textures hachurées en alternance. La démo d'origine est dans ce cas. **Pour respecter la règle « Coloré », il faut passer `palette`** (par exemple `["#22d3ee", "#a78bfa", "#f472b6", "#34d399", "#fbbf24"]`) **et `textures={["solid"]}`**, ou fournir une couleur par ligne via `colorKey`. Ce sont des props prévues par l'auteur, sans aucune modification du code. Surface sombre par défaut (`surface="dark"`).

## Pourquoi pour tes dashboards
- **Répartition des appels** : par issue (traités / abandonnés / débordés / rappels), par file ou par motif, avec le total d'appels du jour au centre. Le clic sur la légende permet d'exclure une file pour voir la répartition du reste.
- **Jauge de QS ou d'occupation** : avec `startAngle={-90}` et `endAngle={90}`, il devient une demi-jauge (QS à 20 s, taux d'occupation, atteinte de l'objectif).
- **Chiffre d'affaires par client ou activité** : `valueFormat="currency"` et `currency="MAD"` ou `"EUR"`, avec le CA total au centre et la part de chaque client dans la légende. Le survol fait ressortir le client sélectionné.
- **Structure des coûts** : masse salariale, télécoms, locaux, IT, dont on lit la part de chaque poste dans la marge.
- Correspond au widget « donut segmenté à bouts arrondis avec total au centre et légende en tableau (valeur + %) » de la référence Vitrea : à poser dans une carte en verre (`bare` + fond translucide flouté) un jour `glass`.

## Proximité Vitrea
**Moyenne** : la forme est très proche du donut Vitrea (segments arrondis, total au centre, légende valeur + %, tracé animé), mais la carte livrée est une surface sombre opaque, pas du verre dépoli. Il faut l'envelopper dans une carte glass et lui passer une palette vive.

## Sélection du jour
Jour impair (23), donc 2 composants individuels. Le tour de rotation reparti le 21/11 avait couvert le rang 3 (dock) ; les rangs du jour sont donc 4 (carte KPI animée) et 5 (graphique animé). Ambiance visée : `glass` (la moins représentée, 7 entrées).
- **Rang 4** : le 1er candidat, **Glowing Card (5328)**, a été récupéré puis **rejeté**. Son code est du HTML brut (`class=` au lieu de `className`) sans le moindre CSS : aucune animation, aucune couleur, inutilisable en l'état. Cette récupération a consommé une unité de quota.
- **Rang 5** : il ne restait qu'une récupération. Elle a servi au candidat n° 1 du rang 5, ce composant. Le type `donut-chart` n'était présent qu'une fois (Earnings Donut Chart, statique et sobre), alors que celui-ci est entièrement animé.
- Aucun vrai graphique en glassmorphism coloré n'ayant été trouvé, il est classé `colore` (à condition de lui passer une palette, voir plus haut).
- Candidats restants pour un prochain jour impair `glass` : Glassmorphism Minimal Metrics (10614), Glass Shine Card (7717), Animated Radial Chart (2504), Donut Breakdown (36591).

## Dépendances npm
- `motion` (import `motion/react`)
- `react`
- `next-themes` (démo uniquement)
- Tailwind CSS

## Fichiers locaux manquants ⚠️
Le composant importe un kit de graphiques local qui n'est **pas** fourni par `get_component` :
- `./tweenly-chart-radial-utils/review-theme.css` : **manquant** (variables de thème)
- `./tweenly-chart-radial-utils/lib-utils` (fonction `cn`, a priori `clsx` + `tailwind-merge`) : **manquant**
- `./tweenly-chart-radial-utils/registry-new-york-lib-chart-kit` : **manquant**. C'est la pièce essentielle : `ChartCard`, `ChartPattern`, `ChartTooltip`, `chartTheme`, `createFormatter`, `polar`, `textureFill`, `toNumber`, `useChartReveal` et les types `ChartBaseProps`, `ChartDatum`, `ChartTexture`, `ChartTheme`. À récupérer via la commande d'installation shadcn (`npx shadcn@latest add "https://21st.dev/r/mirukullacode/tweenly-chart-radial"`), qui doit installer le kit complet.
- La démo importe `@/components/ui/tweenly-chart-radial`, c'est-à-dire `component.tsx`.
