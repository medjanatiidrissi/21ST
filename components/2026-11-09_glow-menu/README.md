# Glow Menu

- **Date** : 2026-11-09
- **Auteur** : uniquesonu — https://21st.dev/@uniquesonu/components/glow-menu
- **ID** : 9404
- **Catégorie** : navigation
- **Type** : menu-bar
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/uniquesonu/glow-menu/default/preview.1761931205867.png
- **Vidéo** : https://cdn.21st.dev/uniquesonu/glow-menu/default/video.1761931205867.mp4

## Description
Barre de menu horizontale (4 entrées + interrupteur clair/sombre) avec icônes lucide, fond verre dépoli et halo global qui apparaît au survol.

## Animations présentes
- Flip 3D (rotateX, ressort) de chaque entrée au survol
- Halo radial coloré par entrée qui grossit (scale x2)
- Halo dégradé bleu/violet/rouge sur toute la barre au survol
- Icônes Soleil/Lune qui tournent et changent d'échelle au changement de thème

## Palette de couleurs
Bleu, orange, vert, rouge, violet ; fond clair par défaut, version sombre disponible.

## Proximité Vitrea
Faible : fond verre dépoli, mais pas de pilule centrée avec onglet actif ni de bulles de verre. (Non requis : ambiance `colore`.)

## Pourquoi pour tes dashboards
- Barre de navigation compacte du dashboard : Accueil, Alertes (QS, abandons), Réglages (seuils), Profil superviseur.
- L'interrupteur clair/sombre convient aux plateaux d'appels (affichage mural sombre) et aux revues CA en salle.

## Justification anti-redondance
Le type `menu-bar` est nouveau dans la bibliothèque. Son mécanisme (flip 3D + halos colorés) ressemble à Hover Gradient NavBar (dock, 2026-11-07), mais il s'agit d'une barre horizontale compacte avec toggle de thème, pas d'un dock fixé en bas.

## Dépendances npm
`framer-motion`, `lucide-react`, `next-themes`, `@radix-ui/react-switch`, `@radix-ui/react-checkbox`, `@radix-ui/react-label`, `class-variance-authority`, Tailwind CSS.

## Fichiers locaux manquants
Aucun fichier local `./xxx`. Le composant importe `@/components/ui/switch` (shadcn, fourni par le registre : à installer via shadcn) ; le demo importe `@/components/ui/glow-menu` (soit `component.tsx`).

## Note
Le premier composant du jour (Animated Sidebar, id 21517) a été récupéré mais rejeté : monochrome (règle « Coloré »). Le quota gratuit (2/jour) était alors épuisé : un seul composant ajouté aujourd'hui.
