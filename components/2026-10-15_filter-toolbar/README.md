# Filter Toolbar

- **Récupéré le** : 2026-10-15
- **Auteur** : [@kuratlielia](https://21st.dev/@kuratlielia/components/filter-toolbar)
- **ID 21st (démo)** : 35030
- **Catégories** : Navigation
- **Aperçu** : https://cdn.21st.dev/user_registry_kuratlielia_1790903117010/filter-toolbar/default/preview.1790980224079.webp

## Description

Barre de filtres actifs sous forme de pastilles animées (champ · valeur), avec suppression individuelle, bouton « Clear all » et un bouton « Add filter » qui se transforme en menu en deux étapes (choix du champ, puis de la valeur). Navigation clavier complète, annonces pour lecteurs d'écran, respect de `prefers-reduced-motion`.

## Pourquoi pour tes dashboards

- **Téléphonie** : filtrer un tableau de bord par campagne, file, site, équipe ou tranche horaire, avec les filtres actifs toujours visibles et retirables en un clic.
- **CA / rentabilité** : filtrer par client, activité, période ou niveau de marge, au-dessus d'un tableau ou de graphiques de CA.

## ⚠️ Fichiers manquants

Le composant importe deux fichiers locaux absents de `component.tsx` :

- `@/components/ui/filter-toolbar-utils/motion-tokens` (durées, courbes et ressorts d'animation)
- `@/components/ui/filter-toolbar-utils/filter-toolbar.module.css` (styles de la barre)

La commande d'installation ci-dessous les récupère. La démo importe aussi `@/components/ui/filter-toolbar` (c'est `component.tsx` une fois installé).

## Dépendances

```bash
npm i motion lucide-react
```

## Installation

```bash
npx shadcn@latest add "https://21st.dev/r/kuratlielia/filter-toolbar?api_key=$API_KEY_21ST"
```
