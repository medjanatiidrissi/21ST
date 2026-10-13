# Funnel Chart

- **Date de récupération** : 2026-10-13
- **Auteur** : [@bklitai](https://21st.dev/@bklitai/components/funnel-chart)
- **Id 21st.dev** : 10127
- **Catégories** : `charts`
- **Aperçu** : https://cdn.21st.dev/lyanchouss/funnel-chart/funnel-chart-two/preview.1772649671445.png

## Description

Graphique en entonnoir animé (horizontal ou vertical, bords courbes ou droits) : chaque étape affiche sa valeur, son pourcentage par rapport à la première étape et son libellé. Survol avec mise en avant de l'étape, couches multiples, dégradés, motifs et grille optionnels.

## Pourquoi pour tes dashboards

- **Téléphonie** : entonnoir du traitement des appels (appels reçus → présentés → décrochés → résolus), pour visualiser d'un coup d'œil les pertes entre l'arrivée et la prise en charge ; entonnoir d'une campagne sortante (contacts → joints → intéressés → ventes).
- **CA / rentabilité** : pipeline commercial (leads → qualifiés → propositions → signés), ou du CA brut à la marge nette (CA → coûts directs → coûts de structure → résultat).

## Dépendances npm

- `motion`
- `clsx`
- `tailwind-merge`

## Fichiers locaux importés mais absents

Aucun. Le composant utilise des variables CSS de thème shadcn (`--chart-1`, `--chart-grid`, `--chart-line-primary`, `--color-muted`) à définir dans ton thème.
