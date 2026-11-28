# Client Management CRM Hub

- **Date** : 2026-11-28
- **Auteur** : wrapcoders — https://21st.dev/@wrapcoders/components/client-management-hub
- **ID** : 47032
- **Catégorie** : dashboard, kpi, charts, navigation
- **Type** : crm-dashboard
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/user_3Jr3Pok902qWg5RW7NgQa9OdjOg/client-management-hub/default/preview.1795444601555.webp
- **Vidéo** : https://cdn.21st.dev/user_3Jr3Pok902qWg5RW7NgQa9OdjOg/client-management-hub/default/video.1795444549407.mp4

## Description
Page de dashboard CRM complète dans un grand panneau arrondi (clair ou sombre) : barre du haut avec pastilles des plateformes connectées (Upwork, Freelancer, Fiverr) et bouton « + », onglets en pilule, recherche dépliable, filtres et bouton d'action principal. En dessous, des chips de filtre par plateforme et une grille de **cartes clients** cliquables, chacune avec un avatar entouré d'un **anneau de progression** et des actions (message, favori). La colonne de droite contient une carte « Agreements » (barre bicolore contrats signés / négociations), une carte « Clients source » (barre segmentée par plateforme avec légende) et un panneau **Copilot IA** avec actions rapides et champ de saisie. Une modale s'ouvre sur le détail d'un client. Toutes les données passent par des props (`clients`, `agreements`, `sources`, `quickActions`), avec des jeux d'exemple exportés.

## Animations présentes
- Anneaux de progression SVG autour des avatars qui se remplissent (`strokeDashoffset`, `transition-all duration-700 ease-out`)
- Onglets en pilule et chips de filtre à transition de couleur et de fond (`transition-all duration-200`)
- Cartes clients qui gagnent bordure et ombre au survol, carte active mise en avant ; pastilles de plateformes qui grossissent au survol (`hover:scale-110`)
- Bouton principal qui se rétracte à l'appui (`active:scale-95`) et ombre colorée indigo
- Apparition en fondu des actions de carte et de la modale (`animate-fadeIn`), fond de modale flouté (`backdrop-blur-sm`)
- Barres de répartition (agreements, sources) qui s'animent quand les données changent

Les animations sont en CSS / Tailwind, sans framer-motion : plus sobres qu'un dashboard `neon`, mais présentes sur tout le parcours.

## Palette de couleurs
Fond blanc lavande (`#E5E1F9`) ou nuit bleutée (`#111222`). Accent principal **indigo `#5B6BF0` / `#6366F1` / `#818CF8`**, complété par du **rose `#EC4899`**, du **bleu ciel `#38BDF8` / `#0284C7`** et de l'**émeraude** pour les plateformes et statuts, dégradés `to-violet-600`, `to-cyan-950`, `to-orange-950` sur les avatars, ombres teintées indigo. Multicolore, mais posé sur une base claire et aérée.

## Pourquoi pour tes dashboards
- **Rentabilité / CA par client** : les cartes clients deviennent des fiches donneurs d'ordre (anneau = taux d'atteinte de l'objectif de CA ou de la marge), la carte « Agreements » montre CA facturé vs en négociation, et « Clients source » la répartition du CA par activité ou par canal.
- **Centre d'appels** : les cartes peuvent représenter des agents ou des files (anneau = taux d'occupation ou QS, couleur de plateforme = site ou campagne). Les chips filtrent par site et la barre segmentée affiche la répartition des volumes d'appels par file.
- **Base de navigation** : la barre du haut (onglets en pilule, recherche, pastilles d'intégrations, bouton « + ») et le panneau Copilot se réutilisent comme en-tête et assistant pour les autres pages de la bibliothèque.

## Sélection du jour
Jour pair (28), donc 2 dashboards complets. Ambiance la moins représentée : `neon` (8, contre 9 `glass` et 13 `colore`), mais aucun dashboard complet `neon` inédit, coloré et animé n'est ressorti des 5 recherches. Le meilleur candidat restant a donc été retenu, en `colore`. Les types `dashboard` (4), `glass-dashboard` (2) et `sales-dashboard` existent déjà, d'où un nouveau type fonctionnel, `crm-dashboard`.

Candidats classés : 1) Client Management CRM Hub (47032), 2) Dashboard Shell (43212), 3) Stocks Dashboard (29424), 4) Financial Dashboard (8253), 5) Glass Smart Home Dashboard (47654).

**Quota** : `get_usage` n'indiquait qu'**1 récupération restante** au début de la tâche. Seul ce dashboard a pu être récupéré ; les candidats 2 à 5 restent pour un prochain jour pair.

## Dépendances npm
- `react`
- `lucide-react`
- Tailwind CSS (avec variante `dark:` en mode classe)

## Fichiers locaux manquants
- Aucun import local `./xxx`. La démo importe `@/components/ui/client-management-hub`, c'est-à-dire `component.tsx`.
- **Classe `animate-fadeIn` non définie** : elle doit être ajoutée à la config Tailwind (keyframes `fadeIn`), sinon le fondu n'a pas lieu et le reste fonctionne normalement.
