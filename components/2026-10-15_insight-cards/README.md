# Insight Cards

- **Récupéré le** : 2026-10-15
- **Auteur** : [@arihantcodes_1f7b8c4d](https://21st.dev/@arihantcodes_1f7b8c4d/components/insight-cards)
- **ID 21st (démo)** : 29167
- **Catégories** : KPI
- **Aperçu** : https://cdn.21st.dev/arihantcodes_1f7b8c4d/insight-cards/default/preview.1790046707395-70c038d0-bb31-4824-8019-c77c712133c4.png

## Description

Grille ou colonne de cartes de métriques. Chaque carte affiche un libellé, une valeur, un mini graphique en barres (spark), une variation en pourcentage colorée (vert / rouge) et une note optionnelle. Variantes `Grid` et `Row`, thème clair et sombre.

## Pourquoi pour tes dashboards

- **Téléphonie** : une carte par KPI (QS, taux d'abandon, temps d'attente, occupation) avec la tendance sur 7 jours en spark et l'écart vs la veille. La note sert à commenter un écart (« abandons en baisse après renfort de l'équipe du soir »).
- **CA / rentabilité** : CA, marge, coûts, avec variation vs période précédente. Attention : la couleur suit le signe de la variation, donc un coût qui baisse (-3 %) s'affiche en rouge alors que c'est positif. À adapter si besoin.

## Dépendances

```bash
npm i lucide-react
```

Le composant utilise aussi `cn` de `@/lib/utils` (présent dans tout projet shadcn/ui) et Tailwind CSS.

## Fichiers manquants

Aucun fichier local `./xxx` n'est importé. La démo importe `@/components/ui/insight-cards` (c'est `component.tsx` une fois installé).

## Installation

```bash
npx shadcn@latest add "https://21st.dev/r/arihantcodes_1f7b8c4d/insight-cards?api_key=$API_KEY_21ST"
```
