# Car sales Dashboard

- **Date** : 2026-11-26
- **Auteur** : Barely-Designer — https://21st.dev/@Barely-Designer/components/car-sales-dashboard
- **ID** : 47113
- **Catégorie** : dashboard, kpi, charts, filters
- **Type** : sales-dashboard
- **Style** : glass
- **Aperçu** : https://cdn.21st.dev/user_3GNGLQPR5JjlxbMszbnWcxMAxz7/car-sales-dashboard/default/preview.1795428067219.webp
- **Vidéo** : https://cdn.21st.dev/user_3GNGLQPR5JjlxbMszbnWcxMAxz7/car-sales-dashboard/default/video.1795427976841.mp4

## Description
Page de dashboard complète de ventes (CA sur 12 mois) en cartes de verre dépoli posées sur une photo de fond (ou un dégradé de repli) : en-tête avec titre et bouton rond jour / nuit, grande carte KPI « Total sales » avec variation S2 vs S1, graphique en barres mensuel (Recharts) avec infobulle (montant + variation vs mois précédent), puis deux classements en barres horizontales « par site » et « par modèle ». Les classements sont **cliquables et se filtrent croisés** : chaque sélection apparaît en chip rouge supprimable dans la carte KPI, tout se recalcule, `Échap` remet à zéro. Données d'exemple déterministes (~48,2 M$) remplaçables via la prop `rows`.

## Animations présentes
- Compteur du CA total qui défile (`animate` de `motion`, easing expo) à chaque changement de filtre
- Barres mensuelles qui poussent à l'apparition (animation Recharts 600 ms) ; la barre survolée se soulève de 3 px et les autres s'estompent
- Barres horizontales des classements en ressort (`motion.span`, spring, apparition en cascade `delay: i * 0.03`)
- Lignes de classement : halo radial qui suit le curseur, soulèvement au survol, effet « ripple » au clic, rétraction à l'appui
- Chips de filtre qui grossissent au survol ; fondu enchaîné de 500 ms entre fonds jour et nuit
- Verre avec **réfraction SVG** (`feTurbulence` + `feDisplacementMap`) sur Chromium, flou + saturation ailleurs
- Respecte `prefers-reduced-motion`

## Palette de couleurs
Verre blanc translucide (jour) ou noir fumé (nuit), accent **rouge carmin `#c4161c`** / **corail `#ff5a5a`** (nuit) sur barres, chips et anneaux de focus, fond de nuit en **dégradé bordeaux `#1a0b0e` → `#3a0f16` → noir**. L'accent est mono-teinte (rouge) mais vif et posé sur photo / dégradé coloré : à recolorer facilement via les variables CSS `--glass-accent`, `--chip-bg`, `--glass-ring`.

## Pourquoi pour tes dashboards
- **Chiffre d'affaires / rentabilité** : usage direct. `location` → client ou site (Casa, Rabat, Fès…), `car` → activité / campagne, `revenue` → CA ; la carte KPI donne le CA total et l'évolution S2 vs S1, le graphique la saisonnalité mensuelle, et le filtrage croisé permet de répondre à « quel CA pour tel client sur telle activité ? ».
- **Volumes d'appels** : remplacer `revenue` par le nombre d'appels traités, `location` par plateau / site et `car` par file d'attente ; le compteur défilant et les classements cliquables donnent un tableau de bord de volumétrie interactif. Le champ `units` existant peut porter les appels abandonnés.
- **Base réutilisable** : les primitives `GlassCard`, `RankedBarList` (classement filtrant animé) et `useCountUp` se réutilisent pour les pages QS / productivité de la bibliothèque.

## Proximité Vitrea
**Moyenne** : cartes en verre dépoli à fine bordure claire et grands arrondis, gros chiffre KPI avec variation, chips de filtre colorées, compteurs qui défilent, graphiques qui se dessinent et cartes qui se soulèvent au survol : l'esprit Vitrea est là. Il manque en revanche la navigation (pas de rail d'icônes ni de barre d'onglets en pilule), les bulles de verre flottantes, le graphique en aires à deux séries et le donut segmenté.

## Sélection du jour
Jour pair (26), donc 2 dashboards complets. Ambiances `neon` et `glass` à égalité (8 chacune) : `glass` retenue. Types `dashboard` (4) et `glass-dashboard` (2) saturés, d'où un type fonctionnel nouveau (`sales-dashboard`).

Candidats classés : 1) Car sales Dashboard (47113), 2) Client Management CRM Hub (47032), 3) TraceRocket Reports Dashboard (47029), 4) Dashboard Shell (43212), 5) Stocks Dashboard (29424).

**Quota** : `get_usage` n'indiquait qu'**1 récupération restante** au début de la tâche. Seul ce dashboard a pu être récupéré ; les candidats 2 à 5 restent pour un prochain jour pair.

## Dépendances npm
- `react`
- `motion` (import `motion` et `motion/react`)
- `recharts`
- Tailwind CSS (classes arbitraires `bg-[var(--…)]`, `size-9`)

## Fichiers locaux manquants
Aucun : `cn` et les styles de verre sont définis dans le composant. La démo importe `@/components/ui/car-sales-dashboard`, c'est-à-dire `component.tsx`.
