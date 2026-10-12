# Revenue Bars Chart

- **Date de récupération** : 2026-10-12
- **Auteur** : @olewandowski1 — https://21st.dev/@olewandowski1/components/charts-1
- **ID (demo)** : 29223
- **Catégories** : charts
- **Aperçu** : https://cdn.21st.dev/7ovr/charts-1/default/preview.1790053697352-53a67a1e-9e89-43cb-8ed2-188208d90e16.png

## Description

Carte avec histogramme du chiffre d'affaires mensuel : étiquettes de valeur au-dessus de chaque barre, infobulle et sélecteur d'année fiscale qui change tout le jeu de données.

## Pourquoi pour tes dashboards

- **CA / rentabilité** : suivi mensuel du chiffre d'affaires ou de la marge, comparaison d'exercices (2022 / 2023 / 2024) en un clic.
- **Téléphonie** : réutilisable tel quel pour le volume d'appels reçus, traités ou abandonnés par mois, ou la QS mensuelle en changeant `dataKey` et le formateur.

## Dépendances npm

`recharts`, `lucide-react`, `@radix-ui/react-select`

Composants shadcn/ui requis : `card`, `chart`, `select` (importés via `@/components/ui/...`).

## Fichiers locaux manquants

Aucun fichier relatif (`./xxx`). `demo.tsx` importe `@/components/ui/charts-1` : c'est `component.tsx` à installer sous ce nom.
