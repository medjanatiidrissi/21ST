# Data Table

- **Date de récupération** : 2026-10-08
- **Auteur** : @wensity — https://21st.dev/@wensity/components/data-table
- **ID 21st.dev** : 31861
- **Catégories** : tables
- **Aperçu** : https://cdn.21st.dev/user_3JFJF7Mbb5ImA8DO9hE1FECx2fT/data-table/default/preview.1790598692899.webp

## Description

Tableau de données avec recherche, tri par colonne, filtres, sélection de lignes, pagination et lignes de détail dépliables (densité compacte / confortable / spacieuse, animation du tri).

## Pourquoi pour tes dashboards

- **Téléphonie** : liste des agents avec QS, taux d'abandon, occupation et productivité triables ; ligne dépliable pour le détail par jour ou par campagne.
- **CA / rentabilité** : tableau par client ou activité (CA, coûts, marge) avec recherche et tri pour repérer les clients les moins rentables.

## Dépendances npm

`@tabler/icons-react`, `clsx`, `tailwind-merge`, `framer-motion`, `react`

## Fichiers locaux

- `demo.tsx` importe `@/components/ui/data-table` : c'est `component.tsx` à placer à cet emplacement. Aucun fichier manquant.
- Utilise des variables CSS du thème shadcn (`--border`, `--card`) ; les variables `--primitive-*` ont des valeurs de repli.
