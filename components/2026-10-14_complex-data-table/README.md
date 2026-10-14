# Complex Data Table

- **Récupéré le** : 2026-10-14
- **Auteur** : [@felipemenezes098](https://21st.dev/@felipemenezes098/components/table-20)
- **ID 21st (démo)** : 22177
- **Catégories** : Tableaux
- **Aperçu** : https://cdn.21st.dev/felipemenezes098/table-20/default/preview.1785131537934-f07d7c89-bddf-45c7-9a37-23d6f3742d9a.png

## Description

Tableau de données basé sur TanStack Table. Il combine tri par colonne, filtre sur le nom, pagination, sélection de lignes par cases à cocher, bascule de visibilité des colonnes et menu d'actions par ligne.

## Pourquoi pour tes dashboards

- **Téléphonie** : liste des agents ou des files avec QS, taux d'abandon et occupation, triable par colonne, avec des colonnes masquables selon le KPI suivi.
- **CA / rentabilité** : tableau des clients ou des activités avec CA et marge, trié par montant, avec un filtre rapide sur le nom du client.

## ⚠️ Fichiers manquants

Le composant importe les primitives UI `@/components/ui/table-20-utils/{badge,button,checkbox,dropdown-menu,input,table}`. Elles ne sont pas incluses dans `component.tsx`. 21st fournit des versions shadcn standard dans `registryDependencies`, mais l'import `DropdownMenuTrigger render={...}` et les props `indeterminate`, `closeOnClick` et `variant="destructive"` supposent une variante basée sur Base UI, qui diffère de ces versions. La commande d'installation les récupère :

```bash
npx shadcn@latest add "https://21st.dev/r/felipemenezes098/table-20?api_key=$API_KEY_21ST"
```

La démo importe aussi `@/components/ui/table-20`.

## Installation

```bash
npm i @tanstack/react-table lucide-react
```
