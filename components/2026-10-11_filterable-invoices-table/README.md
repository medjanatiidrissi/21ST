# Filterable Invoices Table

- **Récupéré le** : 2026-10-11
- **Auteur** : [@olewandowski1](https://21st.dev/@olewandowski1/components/table-2)
- **ID 21st (démo)** : 25152
- **Catégories** : Tableaux
- **Aperçu** : https://cdn.21st.dev/user_registry_7ovr_1782691739820/table-2/default/preview.1787682972651.png

## Description

Tableau de factures basé sur TanStack Table : recherche par client, tri (client, échéance, montant), sélection de lignes par cases à cocher, actions groupées (télécharger, relancer, marquer comme payé), colonnes mode de paiement et échéance, badges de statut (Paid, Pending, Overdue, Refunded), menu d'actions par ligne et pagination. Affiche aussi le total des encours.

## Pourquoi pour tes dashboards

- **Téléphonie** : adaptable en tableau détaillé par agent, par file ou par campagne (QS, abandons, occupation) avec tri, recherche et sélection pour exporter.
- **CA / rentabilité** : suivi des factures et du CA par client, avec encours, impayés (Overdue) et tri par montant ou par échéance.

## ⚠️ Fichiers manquants

La démo importe `@/components/ui/table-2` : c'est `component.tsx`, à placer à cet emplacement. Le composant importe aussi des fichiers locaux absents de la récupération :

- `@/components/ui/table-2-utils/avatar`
- `@/components/ui/table-2-utils/checkbox`
- `@/components/ui/table-2-utils/dropdown-menu`
- `@/components/ui/table-2-utils/icon-placeholder`

Les composants shadcn standards (`button`, `badge`, `input`, `separator`, `sonner`, `table`) sont fournis par shadcn/ui. Pour obtenir l'ensemble :

```bash
npx shadcn@latest add "https://21st.dev/r/olewandowski1/table-2?api_key=$API_KEY_21ST"
```

Il utilise l'API TanStack Table v9 (`useTable`, `tableFeatures`), plus récente que la v8.

## Installation

```bash
npm i @tanstack/react-table sonner class-variance-authority lucide-react @radix-ui/react-slot @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-dropdown-menu @radix-ui/react-separator
```
