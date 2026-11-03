# Rainbow Line Chart

- **Date** : 2026-11-03
- **Auteur** : [@LegionWebDev](https://21st.dev/@LegionWebDev/components/line-chart)
- **Id** : 4635
- **Catégorie** : Graphiques (rang 5 de la rotation : graphique animé)
- **Type** : `line-chart`
- **Style** : colore (ligne dégradée arc-en-ciel avec halo lumineux)
- **Aperçu** : https://cdn.21st.dev/larsen66/line-chart/rainbow-line-chart/preview.1753713042656.png
- **Vidéo** : https://cdn.21st.dev/larsen66/line-chart/rainbow-line-chart/video.1753713042656.mp4

## Description

Courbe de tendance (Recharts + primitives de graphique shadcn) tracée avec un dégradé horizontal bleu → violet → magenta → rouge et un flou lumineux (« glow »), dans une carte avec badge de variation.

## Animations présentes

- Tracé animé de la courbe à l'apparition (animation Recharts par défaut).
- Infobulle au survol.
- Halo lumineux `feGaussianBlur` sur la ligne.

Note : animation modeste (pas de framer-motion), retenue pour le dégradé arc-en-ciel très marqué.

## Palette de couleurs

`#0B84CE` → `#224CD1` → `#3A11C7` → `#7107C6` → `#C900BD` → `#D80155`, badge rouge (`red-500`).

## Pourquoi pour tes dashboards

- **Téléphonie** : évolution de la QS, du taux d'abandon ou du volume d'appels par jour / semaine, avec un badge de variation.
- **CA / rentabilité** : courbe du chiffre d'affaires ou de la marge mensuelle.

## Dépendances npm

`recharts`, `lucide-react`, `class-variance-authority`, `tailwindcss`.

## Dépendances shadcn

`@/components/ui/card`, `@/components/ui/badge`, `@/lib/utils` (`cn`) ; le `component.tsx` fourni est le module `@/components/ui/line-chart` (ChartContainer, ChartTooltip, ChartLegend…).

## Fichiers locaux manquants

Aucun.
