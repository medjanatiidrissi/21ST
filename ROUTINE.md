# Procédure quotidienne : récupération de 2 composants 21st.dev

Exécutée chaque jour à 8h (heure du Maroc) par une tâche planifiée Claude Code.

## Objectif

Récupérer **2 nouveaux composants** (les 2 récupérations gratuites du jour) utiles pour des dashboards de :

1. **KPIs de téléphonie / centre d'appels** : qualité de service (QS), taux d'abandon, temps d'attente, occupation, productivité, disponibilité des agents, volumes d'appels
2. **Rentabilité financière et chiffre d'affaires** : CA, marge, coûts, objectifs, répartition par client ou activité

## Catégories à faire tourner

Choisir les composants pour **équilibrer** le catalogue. On regarde les catégories les moins représentées dans `index.json` :

- `kpi` : cartes KPI / stats, sparklines, jauges
- `charts` : courbes, barres, donuts, heatmaps, funnels, radars
- `tables` : tableaux de données triables / filtrables / paginés
- `navigation` : sidebars, layouts de dashboard, sélecteurs de dates, filtres

## Étapes

1. Lire `index.json` et lister les `id` déjà récupérés.
2. Avec l'outil `search` de 21st.dev (`type: "component"`, `limit: 20`), faire 2 ou 3 recherches ciblées sur les catégories sous-représentées. Exemples de requêtes : « call center dashboard », « data table sorting filter », « date range picker », « gauge chart », « funnel chart », « dashboard sidebar », « heatmap », « revenue profit margin ».
3. Écarter les composants dont l'`id` est déjà dans `index.json`. Écarter aussi les composants marketing ou landing page, ceux au style trop exotique (rétro, 8-bit…) et les doublons fonctionnels.
4. Appeler `get_usage` **avant** toute récupération et lire `freeRetrievalsRemaining` : s'il vaut 0, s'arrêter et le signaler ; s'il vaut 1, ne récupérer qu'un seul composant.
   Choisir les 2 meilleurs candidats, puis appeler `get_component` **l'un après l'autre** (jamais en parallèle) et relire `quota.remaining` après chaque appel.
   - Si `structuredContent.locked = true` ou `found = false`, ne pas réessayer en boucle : prendre le candidat suivant tant qu'il reste du quota (`quota.remaining`).
   - Si le quota est à 0 avant d'avoir 2 composants, sauvegarder ce qui a été obtenu et s'arrêter.
5. Pour chaque composant, créer `components/AAAA-MM-JJ_<slug>/` avec :
   - `component.tsx` : le `componentCode` **à l'identique**
   - `demo.tsx` : le `demoCode` à l'identique
   - `README.md` en français : nom, date, auteur et lien, id, catégories, aperçu, description, **« Pourquoi pour tes dashboards »** (usages concrets téléphonie et CA), dépendances npm, et les fichiers locaux importés mais absents (`./xxx`), signalés comme manquants
6. Ajouter les entrées dans `index.json` et une ligne par composant dans le tableau « Catalogue » du `README.md`.
7. Faire un commit (`Ajout composants du AAAA-MM-JJ : <nom1>, <nom2>`) puis `git push origin main`.

## Règles

- Ne jamais modifier le code récupéré.
- Ne jamais committer de clé d'API.
- Aucune notification à envoyer.
