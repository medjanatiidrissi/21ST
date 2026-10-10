# Sidebar

- **Récupéré le** : 2026-10-10
- **Auteur** : [@wensity](https://21st.dev/@wensity/components/sidebar)
- **ID 21st (démo)** : 31454
- **Catégories** : Navigation
- **Aperçu** : https://cdn.21st.dev/wensity/sidebar/default/preview.1790303578745-d63aca4c-6635-4c7d-b8e4-4fa0a2538765.jpg

## Description

Sidebar d'application repliable qui se réduit en rail d'icônes, avec sections, badges, pied de page utilisateur et pastille active animée. Variantes : default, collapsible, icon-rail, floating, resizable ; groupes imbriqués (`SidebarNested`) et hook `useSidebar`. C'est la base d'un layout de dashboard ou d'une app SaaS.

## Pourquoi pour tes dashboards

- **Téléphonie** : navigation entre les vues Temps réel, QS, Abandons, Occupation / Productivité, Retraits, avec un badge pour le nombre d'alertes ou de files en débordement.
- **CA / rentabilité** : navigation entre CA, Marge, Coûts, Objectifs et par client, avec groupes imbriqués par activité et mode rail pour garder de la place aux graphiques.

## ⚠️ Fichiers manquants

La démo importe `@/components/ui/sidebar` : c'est `component.tsx`, à placer à cet emplacement. Aucun autre fichier local n'est manquant. Le composant utilise les variables CSS shadcn (`--background`, `--foreground`, `--border`, `--muted-foreground`, `--card`, `--primary`) et des tokens optionnels `--primitive-*` avec valeurs de repli.

```bash
npx shadcn@latest add "https://21st.dev/r/wensity/sidebar?api_key=$API_KEY_21ST"
```

## Installation

```bash
npm i framer-motion @base-ui/react @tabler/icons-react clsx tailwind-merge
```
