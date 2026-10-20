# Data Table (bulk actions)

- **Récupéré le** : 2026-10-20
- **Auteur** : [@uvain](https://21st.dev/@uvain/components/data-table-bulk-actions)
- **ID 21st (démo)** : 33506
- **Catégories** : Tableaux
- **Aperçu** : https://cdn.21st.dev/uvain/data-table-bulk-actions/default/preview.1790665384272-34d87f4a-e7c2-41b4-b950-1331ee58df77.jpg

## Description

Tableau de factures basé sur TanStack Table : colonnes triables (aria-sort), recherche, sélection de lignes avec barre d'actions groupées, menu de colonnes, pagination et état vide qui propose d'effacer la recherche. Thèmes clair et sombre.

## Pourquoi pour tes dashboards

- **Téléphonie** : liste d'agents, de files ou de campagnes triable par QS, taux d'abandon ou occupation, avec actions groupées sur une sélection (export, affectation).
- **CA / rentabilité** : suivi des factures et des clients par montant, statut et échéance, avec actions groupées (relance, marquage payé).

## Fichiers manquants

Aucun fichier local `./xxx` manquant. Le composant dépend de `@/lib/utils` (helper `cn` de shadcn/ui) ; la démo importe `@/components/ui/data-table-bulk-actions` (c'est `component.tsx` une fois installé).

## Dépendances

```bash
npm i @radix-ui/react-checkbox @radix-ui/react-dropdown-menu @radix-ui/react-label @radix-ui/react-slot @tanstack/react-table lucide-react
```

## Installation

```bash
npx shadcn@latest add "https://21st.dev/r/uvain/data-table-bulk-actions?api_key=$API_KEY_21ST"
```
