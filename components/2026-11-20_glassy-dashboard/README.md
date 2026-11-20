# Glassy Dashboard

- **Date** : 2026-11-20
- **Auteur** : automateflows — https://21st.dev/@automateflows/components/glassy-dashboard
- **ID** : 46684
- **Catégorie** : dashboard · kpi · charts · tables
- **Type** : glass-dashboard
- **Style** : glass
- **Aperçu** : https://cdn.21st.dev/automate_flows/glassy-dashboard/default/preview.1794964273676-f45099c6-ee8b-4646-a9ef-6f119a3abe75.jpg
- **Vidéo** : https://cdn.21st.dev/automate_flows/glassy-dashboard/default/video.1794964273676-f45099c6-ee8b-4646-a9ef-6f119a3abe75.mp4

## Description
Dashboard complet en verre dépoli (démo « ATLAS Analytics Workspace ») posé sur une photo d'arrière-plan : barre du haut en verre avec recherche, notifications et bascule clair/sombre, **dock de navigation avec indicateur qui glisse**, et 4 vues : *Command Center* (CA, automatisations, alertes), *Trends* (revenus vs coûts par période, export CSV), *Metrics* (commandes, trafic, répartition par appareil en anneau segmenté) et *Premium Operations* (validations, plannings, exceptions, export CSV). KPI avec variations (vert/corail), barres empilées, courbes, jauges, statuts colorés, boîte de dialogue. Props : `workspaceName`, `panelFrost` (intensité du flou), `initialTheme`, `backgroundImage`.

## Animations présentes
- Changement de vue : sortie en fondu + flou (GSAP `to`, blur 8 px) puis entrée en cascade des cartes (`from` y + opacité, `stagger` 0,045 s)
- Barres qui poussent (`scaleY` 0 → 1, stagger) et jauges qui se remplissent (`scaleX`) à chaque vue
- Indicateur du dock qui glisse vers l'onglet actif (transition cubic-bezier sur transform / largeur)
- Bulle de « prompt » révélée par `clip-path` (`@keyframes gd-prompt-in`), survols des segments du donut, boutons et lignes ; respecte `prefers-reduced-motion`

## Palette de couleurs
Mode sombre : verre brun-anthracite (#241B17 / #3B302C) avec accents **corail** (#FF9177), **turquoise** (#75DAC0), **ocre** (#F1BE58), **violet** (#815ADD / #E1B7F9) et **cyan** (#72ECF1). Mode clair : crème chaude (#FFF9F3) avec corail foncé (#A43C27) et vert pétrole (#09644F). Séries de graphiques en `data-tone` (coral / teal / ochre / ink), barres rayées en dégradé.

## Proximité Vitrea
Moyenne à forte : cartes en verre dépoli aux grands arrondis avec fine bordure claire, barre de navigation en pilule avec indicateur qui glisse, cloche de notifications avec badge, KPI avec variation colorée, anneau segmenté par appareil, **export CSV**, apparition en cascade. Il manque les bulles 3D flottantes (remplacées par une photo de fond) et le mode par défaut est clair : passer `initialTheme="dark"` pour s'approcher du fond noir de Vitrea.

## Pourquoi pour tes dashboards
- **CA / rentabilité** : la vue *Trends* (revenus vs coûts, par période, export CSV) devient directement CA vs coûts de production par mois, avec la marge en KPI ; la répartition *Subscriptions / Services / Add-ons* se transpose en CA par client ou par activité.
- **Téléphonie** : *Command Center* → écran superviseur (QS, taux d'abandon, alertes « needs attention » en corail quand un seuil est franchi) ; *Metrics* → volumes d'appels par jour (barres empilées traités / en revue = décrochés / abandonnés) et anneau par canal (entrant, sortant, callback) ; *Operations* → file des actions à valider (plannings, exceptions d'adhérence).
- 4 vues dans un seul composant : une seule page peut servir à la fois le pilotage opérationnel et le reporting financier.

## Justification anti-redondance
Jour pair → dashboard complet imposé. Le type `glass-dashboard` n'existait qu'une fois (Adjustable Glass Dashboard, même auteur) : ce second exemplaire reste autorisé (< 2 avant ajout) et diffère nettement par son ambiance (verre teinté corail/turquoise sur photo, dock à indicateur glissant, 4 vues orientées CA / opérations) là où l'autre est un espace « finances perso » beige et vert sauge avec panneau de réglage du verre.

## Dépendances npm
`gsap`, `@gsap/react`, `lucide-react`, `@fontsource-variable/manrope` (+ React). Styles injectés par le composant (pas de Tailwind requis). L'image de fond par défaut est chargée depuis le CDN 21st.dev (crédit Unsplash affiché).

## Fichiers locaux manquants
Aucun import local `./xxx`. Le demo importe `@/components/ui/glassy-dashboard` (soit `component.tsx`).
