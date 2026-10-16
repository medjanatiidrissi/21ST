# Earnings Donut Chart

- **Récupéré le** : 2026-10-16
- **Auteur** : [@shadcnspace](https://21st.dev/@shadcnspace/components/chart-02)
- **ID 21st (démo)** : 30176
- **Catégories** : Graphiques · KPI
- **Aperçu** : https://cdn.21st.dev/shadcnspace/chart-02/default/preview.1790166892841-e0ebc1e5-2e6a-4a73-9b22-b82e15842bae.png

## Description

Carte avec un donut Recharts (total au centre, tooltip au survol) et, dessous, la liste des sources avec le montant et un badge de croissance en pourcentage.

## Pourquoi pour tes dashboards

- **CA / rentabilité** : répartition du chiffre d'affaires par client, activité ou canal, avec la croissance vs période précédente pour chaque part.
- **Téléphonie** : répartition des appels par motif, par file ou par résultat (traités, abandonnés, transférés), avec le total au centre.

À adapter : les badges de croissance sont tous en vert (`bg-teal-400/10`), même pour une valeur négative, et les libellés de la démo parlent de « visitors ».

## Dépendances

```bash
npm i recharts class-variance-authority
```

Composants shadcn/ui requis : `card`, `badge`, `chart` (`npx shadcn@latest add card badge chart`), ainsi que `cn` de `@/lib/utils`. Le code de `chart.tsx` est fourni par la registry 21st. Les couleurs utilisent les variables Tailwind v4 `--color-blue-500` et `--color-sky-400`.

## Fichiers manquants

Aucun fichier local `./xxx` n'est importé. La démo importe `@/components/ui/chart-02` (c'est `component.tsx` une fois installé).

## Installation

```bash
npx shadcn@latest add "https://21st.dev/r/shadcnspace/chart-02?api_key=$API_KEY_21ST"
```
