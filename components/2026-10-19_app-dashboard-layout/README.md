# App Dashboard Layout

- **Récupéré le** : 2026-10-19
- **Auteur** : [@shadcnstore](https://21st.dev/@shadcnstore/components/app-1)
- **ID 21st (démo)** : 28770
- **Catégories** : Navigation (layout de dashboard) · KPI · Graphiques
- **Aperçu** : https://cdn.21st.dev/shadcnstore/app-1/default/preview.1790007039417-1f4477d8-e891-458c-9a9c-2e6f3409d3d2.png

## Description

Squelette complet de dashboard : sidebar rétractable, en-tête avec recherche, notifications et avatar, quatre cartes de stats, un graphique en aires Recharts (deux séries, ouvertes contre terminées), une liste de projets avec barres de progression et un fil d'activité récente. Responsive, avec thème clair et sombre.

## Pourquoi pour tes dashboards

- **Téléphonie** : base de page pour un tableau de bord centre d'appels. Les quatre cartes deviennent QS, taux d'abandon, occupation et appels traités, le graphique montre le volume d'appels reçus contre traités par semaine.
- **CA / rentabilité** : les cartes deviennent CA, marge, coûts et taux d'atteinte de l'objectif. La liste de projets sert pour l'avancement par client ou activité.

## ⚠️ Fichiers manquants

Le composant importe des fichiers locaux que 21st ne renvoie pas :

- `@/components/ui/app-1-utils/sidebar` (`SidebarInset`, `SidebarProvider`, `SidebarTrigger`)
- `@/components/ui/app-1-utils/app-1-sidebar` (`App1Sidebar`)
- `@/components/ui/app-1-utils/app-1-data` (`app1Activity`, `app1Chart`, `app1ChartConfig`, `app1Projects`, `app1User`)

Pour les obtenir :

```bash
npx shadcn@latest add "https://21st.dev/r/shadcnstore/app-1?api_key=$API_KEY_21ST"
```

Les composants shadcn (`avatar`, `badge`, `button`, `card`, `chart`, `progress`) sont standards.

## Installation

```bash
npm i recharts lucide-react class-variance-authority @radix-ui/react-slot @radix-ui/react-avatar @radix-ui/react-label @radix-ui/react-progress @radix-ui/react-dialog @radix-ui/react-tooltip @radix-ui/react-separator
```
