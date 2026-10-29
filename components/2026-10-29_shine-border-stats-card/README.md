# Shine Border Stats Card

- **Date** : 2026-10-29
- **Auteur** : [@shadcnspace](https://21st.dev/@shadcnspace/components/shine-border-04)
- **Id** : 18032
- **Catégorie** : KPI · Graphiques (carte de stats)
- **Type** : `shine-border-card`
- **Style** : neon (faisceau lumineux animé sur fond sombre)
- **Aperçu** : https://cdn.21st.dev/shadcnspace/shine-border-04/default/preview.1784402601573-8aa63fe9-dcfb-4aa8-9e0e-f6e1410f65a1.png
- **Vidéo** : https://cdn.21st.dev/shadcnspace/shine-border-04/default/video.1784402601573-8aa63fe9-dcfb-4aa8-9e0e-f6e1410f65a1.mp4

## Description

Bordure « shine » : un faisceau conique bleu tourne en continu autour d'une carte de statistiques « Business Overview » (3 lignes de KPIs avec icône, valeur et variation, plus un bouton « View Full Report »).

## Animations présentes

- Faisceau `conic-gradient` qui tourne en boucle autour de la carte (keyframes CSS `rotating-beam`, durée réglable).
- Pastille « live » teal qui pulse (`animate-pulse`).

## Palette de couleurs

Bleu vif (`--color-blue-500`, faisceau), teal (`teal-400`, variation positive et pastille live), rouge (`red-500`, variation négative), sur fond carte sombre/clair du thème shadcn.

## Pourquoi pour tes dashboards

- **Téléphonie** : mettre en valeur le KPI critique du moment (QS, taux d'abandon, appels en attente) avec le faisceau qui attire l'œil, et la pastille live pour signaler un flux temps réel.
- **CA / rentabilité** : carte « Business Overview » pour CA du jour, marge, nombre de clients, avec variation colorée par rapport à la veille.

Remarque : proche des `kpi-card` existants (3 déjà), mais retenu pour la bordure animée, très différente des cartes précédentes.

## Dépendances npm

`@radix-ui/react-slot`, `class-variance-authority`, `lucide-react`, `tailwindcss` (utilitaires `--color-blue-500`, `p-(--bw)` → Tailwind v4).

## Dépendances shadcn (non incluses ici)

`@/components/ui/card`, `@/components/ui/badge`, `@/components/ui/button`, `@/lib/utils` (`cn`).

## Fichiers locaux manquants

Aucun fichier `./xxx` importé. `demo.tsx` importe `@/components/ui/shine-border-04` (= `component.tsx` une fois installé).
