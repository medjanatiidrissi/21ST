# KPI Tile

- **Récupéré le** : 2026-10-21
- **Auteur** : [@konsstepnov](https://21st.dev/@konsstepnov/components/kpi-tile)
- **ID 21st (démo)** : 40086
- **Catégories** : KPI
- **Aperçu** : https://cdn.21st.dev/user_3IUjdJMMwHCyIYPZhphFUzxFieD/kpi-tile/default/preview.1792509306060.webp

## Description

Tuile KPI compacte : valeur qui défile vers chaque nouveau chiffre, variation avec flèche qui pivote (option « plus bas = mieux »), sparkline SVG animée qui affiche la valeur de n'importe quel jour au survol ou aux flèches du clavier. États chargement et vide.

## Pourquoi pour tes dashboards

- **Téléphonie** : taux d'abandon ou temps d'attente (`lowerIsBetter`), QS, occupation, avec tendance sur 14 jours et mise à jour en direct.
- **CA / rentabilité** : CA du jour, marge, coûts, avec variation vs hier / semaine précédente et sparkline.

## Fichiers manquants

Aucun fichier local `./xxx` manquant. La démo importe `@/components/ui/kpi-tile` (c'est `component.tsx` une fois installé).

## Dépendances

```bash
npm i clsx tailwind-merge lucide-react motion
```

## Installation

```bash
npx shadcn@latest add "https://21st.dev/r/konsstepnov/kpi-tile?api_key=$API_KEY_21ST"
```
