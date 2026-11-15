# Sliding Tabs

- **Date** : 2026-11-15
- **Auteur** : ruixen.ui — https://21st.dev/@ruixen.ui/components/sliding-tabs
- **ID** : 7877
- **Catégorie** : navigation
- **Type** : tabs
- **Style** : neon
- **Aperçu** : https://cdn.21st.dev/user_2y5Wd5l713ZIFYjX19aZXSyXd6b/sliding-tabs/default/preview.1787845246086.webp
- **Vidéo** : https://cdn.21st.dev/user_2y5Wd5l713ZIFYjX19aZXSyXd6b/sliding-tabs/default/video.1787845239766.mp4

## Description
Barre d'onglets en pilule translucide (backdrop-blur) dont l'onglet actif est surligné par une barre en dégradé violet → cyan → émeraude qui glisse d'un onglet à l'autre, doublée d'un halo flou lumineux. Navigation clavier (flèches, Home, End), panneaux associés à chaque onglet, callback `onChange`.

## Animations présentes
- Barre colorée qui glisse vers l'onglet actif (ressort framer-motion, stiffness 300 / damping 28)
- Halo flou (`blur-2xl`) qui suit la barre avec un ressort légèrement plus mou (effet de traînée lumineuse)
- Fondu d'opacité du halo, transition de couleur du texte (blanc sur l'onglet actif)
- Remesure automatique (ResizeObserver) : la barre reste calée au redimensionnement

## Palette de couleurs
- Dégradé de l'indicateur : violet #7c3aed → cyan #06b6d4 → émeraude #10b981 (`mix-blend-mode: screen`)
- Halo : même dégradé à 28 % d'opacité, flouté
- Conteneur : `bg-background/50` + `border-border` (thème shadcn) ; sur fond sombre, rendu néon maximal

## Pourquoi pour tes dashboards
- **Basculer les vues du plateau** : « Temps réel / Journée / Semaine / Mois » ou « Entrants / Sortants / Callbacks » au-dessus des graphiques de QS, d'abandons et d'occupation.
- **Rentabilité** : onglets « CA / Marge / Coûts / Objectifs » ou un onglet par client / activité, chaque panneau contenant ses KPIs.
- Le dégradé violet-cyan-vert s'accorde avec les autres pièces néon de la bibliothèque (Halo Notification, Underwater Dashboard).

## Rotation
Rang 3 (onglets animés / dock / menu animé). Type `tabs` présent 1 seule fois (Pill Morph Tabs, glass) : autorisé.

## Dépendances npm
`framer-motion`, `@radix-ui/react-slot`, `class-variance-authority`, Tailwind CSS.

## Fichiers locaux manquants
Aucun fichier `./xxx`. Imports à fournir : `@/lib/utils` (`cn`) et `@/components/ui/button` (Button shadcn standard, fourni par le registre 21st.dev via l'install). Le demo importe `@/components/ui/sliding-tabs` (soit `component.tsx`).
