# LumaBar

- **Date de récupération** : 2026-10-25
- **Auteur** : [@ruixen.ui](https://21st.dev/@ruixen.ui/components/futuristic-nav)
- **Id** : 5841
- **Catégorie** : navigation
- **Type** : navbar
- **Style** : glass
- **Aperçu** : https://cdn.21st.dev/ruixen.ui/futuristic-nav/default/preview.1755844532675.png
- **Vidéo** : https://cdn.21st.dev/ruixen.ui/futuristic-nav/default/video.1755844532675.mp4

## Description

Barre de navigation flottante en pilule, en glassmorphism (fond translucide + `backdrop-blur-2xl`), avec une lueur dégradée derrière l'icône active et des infobulles au survol.

## Animations présentes

- Lueur dégradée qui glisse d'une icône à l'autre (framer-motion, ressort `stiffness 500 / damping 30`)
- Icône active agrandie (×1.4), zoom ×1.2 au survol
- Infobulles qui apparaissent en fondu
- Couleur de survol bleue

## Palette de couleurs

Dégradé bleu `blue-400` vers violet `purple-500` pour la lueur, texte gris, survol `blue-500`, fond verre blanc/noir à 20 %.

## Pourquoi pour tes dashboards

- **Téléphonie** : navigation mobile / tablette rapide pour un superviseur entre Temps réel, Alertes (abandons, QS sous seuil), Agents, Réglages.
- **CA** : bascule entre vues CA, Marge, Coûts, Objectifs ; l'icône d'alerte peut signaler un écart à l'objectif.
- Les libellés par défaut (Home, Search, Alerts…) sont à remplacer.

## Dépendances npm

`framer-motion`, `lucide-react`, `react`, Tailwind CSS.

## Fichiers locaux manquants

Aucun. `demo.tsx` importe `@/components/ui/futuristic-nav` (alias du projet cible, à adapter).

## Remarque

Un seul composant récupéré aujourd'hui : le quota gratuit n'offrait plus qu'une récupération (`freeRetrievalsRemaining` = 1).
