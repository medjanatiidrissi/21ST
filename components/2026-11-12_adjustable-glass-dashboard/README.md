# Adjustable Glass Dashboard

- **Date** : 2026-11-12
- **Auteur** : automate_flows — https://21st.dev/@automate_flows/components/adjustable-glass-dashboard
- **ID** : 44682
- **Catégorie** : dashboard · kpi · charts · tables
- **Type** : glass-dashboard
- **Style** : glass
- **Aperçu** : https://cdn.21st.dev/troyjlorents-gh/adjustable-glass-dashboard/default/preview.1793945722449-10a4985d-fea7-4d84-89a3-13fe3849845d.jpg
- **Vidéo** : https://cdn.21st.dev/troyjlorents-gh/adjustable-glass-dashboard/default/video.1793945722449-10a4985d-fea7-4d84-89a3-13fe3849845d.mp4

## Description
Dashboard complet en glassmorphism (démo « Personal Finance Workspace ») : rail de navigation, en-tête avec bascule clair/sombre et notifications, 4 vues (Overview, Activity, Savings, Reports), solde avec variation, graphique de cash-flow en aires par période, tableau de transactions avec recherche et **export CSV**, objectifs d'épargne avec progression, et dock (mobile). Un panneau « Glass appearance » règle en direct le flou, l'opacité, la saturation, la teinte et l'éclairage des bords (avec préréglages). Toutes les données passent par des props ; peut suivre le thème shadcn de l'hôte (`useHostTheme`).

## Animations présentes
- Apparition en cascade des panneaux à chaque changement de vue (GSAP `fromTo` : translation, fondu, défloutage, `stagger` 0,045 s)
- Transitions CSS sur le dock, les onglets segmentés, les boutons et les popovers (notifications, réglages)
- Matériau de verre réglable en temps réel (flou / saturation / teinte appliqués via variables CSS)
- Effets au survol sur les boutons, le dock et les lignes ; respecte `prefers-reduced-motion`

## Palette de couleurs
Démo « warm » : verre teinté sable (#EADBC7) sur fond grège (#D6CEBF) / anthracite chaud (#282A25) en sombre, accent vert sauge (#326B54 / #91D5B0), statut « en attente » ambre (#805B20 / #E1C383), surfaces revenus vertes. ⚠️ Palette plutôt douce et terreuse (2 accents) : pour un rendu plus vif, surcharger les variables `--gw-accent`, `--gw-brand`, `--gw-pending`, etc. (toutes exposées dans `demo.tsx`) et la teinte du verre.

## Proximité Vitrea
Moyenne : cartes en verre dépoli aux grands arrondis, rail d'icônes vertical, notifications, onglets segmentés et graphique en aires avec grosse valeur + variation, apparition en cascade. En revanche pas de bulles 3D flottantes, pas de donut segmenté et l'ambiance par défaut est claire/beige plutôt que noire.

## Pourquoi pour tes dashboards
- **CA / rentabilité** : la vue Overview (solde + variation + cash-flow par période) se transpose directement en CA du mois vs objectif ; la vue Reports en répartition des coûts par catégorie/client ; l'export CSV des transactions sert pour les factures clients.
- **Téléphonie** : les objectifs « Savings » deviennent des jauges d'objectifs (QS ≥ 80 %, taux d'abandon ≤ 5 %, occupation cible) ; le tableau Activity, avec recherche et statut *Completed/Pending*, devient un journal d'appels ou d'incidents par file.
- Le panneau de réglage du verre permet d'adapter le rendu à un écran mural (moins de flou, plus de contraste).

## Justification anti-redondance
Le type générique `dashboard` est déjà présent (App Dashboard Layout, Web3Bento, Analytics Bento) : jour pair, la routine impose des dashboards complets. Celui-ci est classé `glass-dashboard` car son style est radicalement différent des exemplaires existants : premier dashboard complet en glassmorphism réglable (les autres sont sobre shadcn, bento néon lime et bento coloré), avec vues multiples, recherche et export CSV.

## Dépendances npm
`gsap`, `@gsap/react`, `lucide-react` (+ React). Styles injectés par le composant (pas de Tailwind requis).

## Fichiers locaux manquants
Aucun import local `./xxx`. Le demo importe `@/components/ui/adjustable-glass-dashboard` (soit `component.tsx`).
