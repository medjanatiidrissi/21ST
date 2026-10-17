# Calendar Heatmap

- **Récupéré le** : 2026-10-17
- **Auteur** : [@arihantcodes_1f7b8c4d](https://21st.dev/@arihantcodes_1f7b8c4d/components/calendar-heatmap)
- **ID 21st (démo)** : 28204
- **Catégories** : Graphiques
- **Aperçu** : https://cdn.21st.dev/arihantcodes_1f7b8c4d/calendar-heatmap/default/preview.1789956984692-a92c4c18-9935-477b-b894-30f91d264e23.png

## Description

Grille de type « contributions GitHub » : une année de valeurs quotidiennes en colonnes de semaines, avec intensité de couleur en 5 niveaux, étiquettes de mois, légende, série en cours et plus longue série, infobulle au survol, états chargement / vide / erreur. SVG pur, sans Recharts.

## Pourquoi pour tes dashboards

- **Téléphonie** : charge d'appels par jour sur l'année pour repérer les pics, les jours creux et la saisonnalité (données `{ t, value }`).
- **CA / rentabilité** : CA quotidien ou jours au-dessus de l'objectif, en changeant `label` et `hue`.

## ⚠️ Fichiers manquants

Le composant importe `@/components/ui/calendar-heatmap-utils/chart-engine` (`ChartState`, `Stat`, `Keyframes`, `intensityColor`, `useElementWidth`, etc.) et `@/lib/utils` (`cn`). Pour les obtenir :

```bash
npx shadcn@latest add "https://21st.dev/r/arihantcodes_1f7b8c4d/calendar-heatmap?api_key=$API_KEY_21ST"
```

## Installation

Aucune dépendance npm en plus de React et Tailwind.
