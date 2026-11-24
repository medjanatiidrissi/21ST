# GeoSales Order Dashboard

- **Date** : 2026-11-24
- **Auteur** : wrapcoders — https://21st.dev/@wrapcoders/components/geosales-order-dashboard
- **ID** : 47033
- **Catégorie** : dashboard, tables, navigation
- **Type** : orders-dashboard
- **Style** : glass
- **Aperçu** : https://cdn.21st.dev/user_3Jr3Pok902qWg5RW7NgQa9OdjOg/geosales-order-dashboard/default/preview.1795444491071.webp
- **Vidéo** : https://cdn.21st.dev/user_3Jr3Pok902qWg5RW7NgQa9OdjOg/geosales-order-dashboard/default/video.1795444495253.mp4

## Description
Page de dashboard complète en « acrylique sombre » pour le suivi de commandes logistiques : rail d'icônes vertical à gauche (logo dégradé ambre, 7 entrées avec infobulles, badge de notification, indicateur lumineux sur l'entrée active), barre du haut avec titre, liens Overview / Map view / Admin panel et bouton pilule lumineux, grand titre « Orders », contrôle segmenté d'onglets (All / Active / Drafts / In transit / Completed), recherche instantanée, barre d'actions groupées qui apparaît dès qu'une ligne est sélectionnée (compteur + « Export Manifest ») et tableau triable par colonne avec cases à cocher, badges de statut colorés et pied de tableau récapitulatif (affichées / livrées / en transit). Mode clair et sombre.

## Animations présentes
- Transitions de couleur sur tous les éléments interactifs (rail, onglets, liens, lignes du tableau, en-têtes triables)
- Halo lumineux (`box-shadow` vert lime) sur l'entrée active du rail, les cases cochées et le bouton pilule, renforcé au survol
- Icône de statut « Pending » en pointillés qui pulse (`animate-pulse`)
- Icône du lien externe qui glisse en diagonale au survol ; logo qui se rétracte au clic (`active:scale-95`)
- Flèches de tri qui apparaissent en fondu au survol des en-têtes
- Barre d'actions groupées qui apparaît/disparaît selon la sélection
- Halos d'ambiance flous (ambre et lime) en arrière-plan de la carte

⚠️ Pas de framer-motion : les animations sont des transitions CSS/Tailwind, plus discrètes que celles des dashboards précédents (pas de compteurs ni de graphiques qui se dessinent).

## Palette de couleurs
Fond anthracite translucide (`#14161b`/95 avec `backdrop-blur-xl`), accent principal **vert lime néon `#9bef3c`** avec glow, logo en **dégradé ambre → orange**, badges de statut **rose** (en attente), **émeraude** (livré) et **ambre** (en transit). Texte blanc / zinc.

## Pourquoi pour tes dashboards
- **Suivi des tickets / rappels du centre d'appels** : remplacer les commandes par les dossiers clients ou les rappels programmés, avec les onglets « En attente / En cours / Clôturés » et les badges colorés (rose = en attente de rappel, ambre = en cours, émeraude = résolu). La recherche instantanée filtre par numéro, agent ou motif.
- **Suivi de la facturation et du CA** : lignes = factures par client, colonne « Payment » = statut de règlement (impayé / en cours / encaissé), et le pied du tableau donne le nombre de factures encaissées. La sélection multiple + « Export Manifest » se transforme en export ou relance groupée.
- **Squelette de page** : le rail d'icônes vertical + barre du haut + titre + onglets segmentés est une base réutilisable pour toutes les pages de la bibliothèque (QS, productivité, rentabilité), en remplaçant le tableau par des cartes KPI et graphiques déjà présents (Tweenly Chart Radial, Aurora Flow Chart…).

## Proximité Vitrea
**Moyenne** : on retrouve la structure de navigation Vitrea (logo en pastille, rail d'icônes vertical à gauche avec entrée active surlignée, badge de notification, grand titre de page, onglets segmentés avec onglet actif en relief, export) et une carte translucide floutée sur fond anthracite. En revanche, pas de bulles de verre flottantes, pas de KPIs avec icônes rondes, pas de graphiques (aires / donut), et l'accent lime néon tire vers l'ambiance `neon`.

## Sélection du jour
Jour pair (24), donc 2 dashboards complets. Ambiance visée : `glass` (la moins représentée, 7 entrées). Les types `dashboard` (4) et `glass-dashboard` (2) étant saturés, on a cherché des dashboards d'un type fonctionnel nouveau.

Candidats classés : 1) GeoSales Order Dashboard (47033), 2) Client Management CRM Hub (47032), 3) Car sales Dashboard (47113), 4) TraceRocket Reports Dashboard (47029), 5) Financial Dashboard (8253).

**Quota** : `get_usage` n'indiquait plus qu'**1 récupération restante** au début de la tâche (une récupération du jour avait déjà été consommée ailleurs). Seul ce dashboard a donc pu être récupéré. Les candidats 2 à 5 restent disponibles pour un prochain jour pair.

## Dépendances npm
- `react`
- `lucide-react`
- `clsx`
- `tailwind-merge`
- Tailwind CSS (les classes `h-8.5` / `pl-8.5` demandent Tailwind v4 ou une extension de l'échelle d'espacement)

## Fichiers locaux manquants
Aucun : `cn` est défini dans le composant. La démo importe `@/components/ui/geosales-order-dashboard`, c'est-à-dire `component.tsx`.
