# Streaming Data Rows

- **Récupéré le** : 2026-10-18
- **Auteur** : [@rmahammad](https://21st.dev/@rmahammad/components/streaming-data-rows)
- **ID 21st (démo)** : 29368
- **Catégories** : Tableaux
- **Aperçu** : https://cdn.21st.dev/rmahammad/streaming-data-rows/default/preview.1790069508080-60d6e586-78d5-44b1-9a7e-05fb8b3d5930.png

## Description

Tableau « live » animé : insertion, mise à jour et retri des lignes, surbrillance des cellules modifiées (avec flèche ▲/▼), morphing des valeurs numériques, pastilles de statut, états chargement / vide / erreur, tri par colonne, actions par ligne, affichage en cartes empilées sur petit conteneur et support de `prefers-reduced-motion`.

## Pourquoi pour tes dashboards

- **Téléphonie** : supervision temps réel des agents (statut disponible / en appel / pause, durée en cours, appels traités) ou file d'attente avec temps d'attente qui évolue, tri par temps d'attente le plus long.
- **CA / rentabilité** : suivi live des commandes ou factures du jour, CA par client mis à jour en continu avec indication de hausse / baisse.

## ⚠️ Fichiers manquants

Le composant importe `@/components/ui/streaming-data-rows-utils/motiq` (`useReducedMotion`, `useAnimatedNumber`, `formatNumber`, `getStatusMeta`, `statusVars`, `StatusTone`) et `@/lib/utils` (`cn`). 21st ne renvoie que le fichier principal. Pour les obtenir :

```bash
npx shadcn@latest add "https://21st.dev/r/rmahammad/streaming-data-rows?api_key=$API_KEY_21ST"
```

Le composant utilise aussi les variables CSS `--color-border`, `--color-surface`, `--color-fg`, `--color-muted`, `--color-accent`, `--color-focus`, `--color-error`, `--color-bg-secondary` et `--shadow-sm`.

## Installation

```bash
npm i motion
```
