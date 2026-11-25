# Sunburst Chart

- **Date** : 2026-11-25
- **Auteur** : klyv-ui — https://21st.dev/@klyv-ui/components/sunburst-chart
- **ID** : 38726
- **Catégorie** : charts
- **Type** : sunburst
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/user_registry_klyv-ui_1791308669867/sunburst-chart/default/preview.1792153562393.webp
- **Vidéo** : https://cdn.21st.dev/user_registry_klyv-ui_1791308669867/sunburst-chart/default/video.1792153557075.mp4

## Description
Graphique hiérarchique en anneaux concentriques, dessiné en SVG. Le total est au centre, puis chaque niveau occupe un anneau plus loin, et chaque arc est proportionnel à sa part dans son parent. Un clic (ou Entrée) sur une branche zoome dessus : elle devient le centre, et un fil d'Ariane permet de remonter. L'infobulle donne la valeur, la part dans le parent et la part du total. Le graphique est entièrement navigable au clavier (flèches pour parcourir les anneaux, Retour arrière pour dézoomer) et comprend une liste cachée pour les lecteurs d'écran. Props utiles : `depth` (nombre d'anneaux affichés), `format`, `valueLabel`, `onZoom`, et `color` par nœud.

## Animations présentes
- Apparition : les anneaux passent de `scale(0.82)` + opacité 0 à leur taille réelle (`useDrawIn` + `DRAW_IN_CLASS`, transition `transform`/`opacity`)
- Chaque zoom remonte le groupe d'anneaux (`key={focus.id}`), ce qui rejoue l'animation d'apparition sur la nouvelle branche
- Au survol, les autres arcs s'atténuent à 55 % (transition d'opacité) et un contour souligne l'arc actif
- Transition de couleur sur les boutons du fil d'Ariane

L'animation reste plus sobre que celle des graphiques framer-motion de la bibliothèque : il n'y a pas de balayage angulaire.

## Palette de couleurs
Chaque branche de premier niveau prend une couleur de série (`SERIES_COLORS`, dans le fichier utilitaire manquant). Ses descendants sont la même teinte, progressivement mélangée à la surface (`color-mix(in oklab, …)`, −24 % par niveau). Chaque branche forme ainsi une « famille » de couleur, lisible sans légende. On peut imposer une couleur vive par branche avec la prop `color` sur les nœuds de premier niveau. Par exemple : `#22d3ee` pour Inbound, `#a78bfa` pour Outbound, `#f472b6` pour Rappels, `#fbbf24` pour Débordement. Ça reste dans l'usage prévu par l'auteur, sans toucher au code.

## Pourquoi pour tes dashboards
- **Décomposition des appels** : total d'appels au centre → files (SAV, Ventes, Recouvrement) → issue (traité, abandonné, débordé) → tranche d'attente (< 20 s, 20–60 s, > 60 s). Un clic sur une file isole sa répartition, pratique pour expliquer une QS dégradée.
- **Chiffre d'affaires par client et activité** : CA total au centre → client → activité (inbound, outbound, back-office) → mois. `format={(v) => \`${v.toFixed(1)} k MAD\`}` et `valueLabel="CA"`.
- **Structure des coûts et marge** : coûts totaux → masse salariale / télécoms / IT / locaux → sous-postes. L'infobulle « Share of total » donne directement le poids de chaque poste.
- **Temps de production des agents** : temps logué → en appel / disponible / pauses (avec le détail de chaque type de pause) / formation. C'est un bon complément aux KPIs d'occupation.
- Nouveau type dans la bibliothèque : aucun graphique hiérarchique n'était encore présent. Le sankey montre des flux, alors qu'ici on voit l'emboîtement des parts.

## Sélection du jour
Jour impair (25), donc 2 composants individuels. Le tour de rotation reparti le 21/11 a couvert les rangs 1 à 3 le 21/11, puis 4 et 5 le 23/11. Les rangs du jour sont donc **6 (graphique spécialisé)** et **7 (widget temps réel)**. Ambiance visée : `neon` (égalité avec `glass`, 8 entrées chacune).
- **Rang 6** : le 1er candidat, ce composant, a été retenu. Il n'est pas néon : il est classé `colore`. Aucun treemap, waterfall ou bullet chart néon animé n'est sorti des recherches.
- **Rang 7** : **Live Visitors Map (@lumesec, 45742)** a été récupéré puis **rejeté** : carte en points gris avec un seul accent (`--lumesec`) sur la `bg-card` shadcn par défaut, donc monochrome (règle « Coloré »). Le quota gratuit était alors épuisé.
- Candidats restants pour un prochain rang 6 ou 7 : Treemap chart (visx, 2351), Gantt Chart (klyv-ui, 38523), Globe Traffic (46905), Real time Analytics (9633), Unlumen Animated List (38150).

## Dépendances npm
- `react`
- Tailwind CSS (avec des tokens de thème personnalisés : `ink`, `ink-soft`, `ink-faint`, `surface`, `line`, `--color-surface`, `--radius-card`, `--shadow-card`, `--radius-6`)
- `recharts` : listé par le registre pour le `chart.tsx` shadcn, mais le composant lui-même ne l'utilise pas

## Fichiers locaux manquants ⚠️
Le composant importe un kit utilitaire qui n'est **pas** fourni par `get_component` :
- `@/components/ui/sunburst-chart-utils/chart` (`formatTick`, `SERIES_COLORS`) : **manquant**. C'est lui qui définit la palette.
- `@/components/ui/sunburst-chart-utils/chart-tooltip` (`ChartTooltip`) : **manquant**
- `@/components/ui/sunburst-chart-utils/visually-hidden` (`VisuallyHidden`) : **manquant**
- `@/components/ui/sunburst-chart-utils/icons` (`ChevronRightIcon`) : **manquant**
- `@/components/ui/sunburst-chart-utils/plot` (`DRAW_IN_CLASS`, `PlotAnnouncer`, `PlotTip`, `useDrawIn`) : **manquant**. C'est lui qui pilote l'animation d'apparition.
- `@/lib/utils` (`cn`) : utilitaire shadcn standard
- Pour tout récupérer, utiliser la commande d'installation : `npx shadcn@latest add "https://21st.dev/r/klyv-ui/sunburst-chart"`
