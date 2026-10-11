# Gauge

- **Récupéré le** : 2026-10-11
- **Auteur** : [@designali-in](https://21st.dev/@designali-in/components/gauge-1)
- **ID 21st (démo)** : 3719
- **Catégories** : Cartes KPI · Graphiques
- **Aperçu** : https://cdn.21st.dev/designali-in/gauge-1/default/preview.1751651719142.png

## Description

Jauge circulaire SVG animée (framer-motion) avec compteur animé, formats complet, demi-cercle ou quart, dégradé, graduations, effet de lueur, anneaux multiples, seuils colorés et libellé. La couleur peut suivre la valeur (danger, warning, info, success) ou une table de seuils personnalisée.

## Pourquoi pour tes dashboards

- **Téléphonie** : niveau de service (QS) face à l'objectif, taux d'occupation, taux de décroché ou d'abandon, avec seuils rouge / orange / vert.
- **CA / rentabilité** : taux de marge, avancement du CA vers l'objectif mensuel ou annuel, utilisation du budget.

## ⚠️ Fichiers manquants

Aucun fichier local `./xxx` n'est importé. La démo importe `@/components/ui/gauge-1` : c'est `component.tsx`, à placer à cet emplacement. Le composant utilise `@/lib/utils` (`cn`, fourni par shadcn/ui).

```bash
npx shadcn@latest add "https://21st.dev/r/designali-in/gauge-1?api_key=$API_KEY_21ST"
```

## Installation

```bash
npm i framer-motion clsx tailwind-merge
```
