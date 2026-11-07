# Hover Gradient NavBar

- **Date** : 2026-11-07
- **Auteur** : ruixen.ui — https://21st.dev/@ruixen.ui/components/hover-gradient-nav-bar
- **ID** : 5837
- **Catégorie** : navigation
- **Type** : dock
- **Style** : glass
- **Aperçu** : https://cdn.21st.dev/user_2y5Wd5l713ZIFYjX19aZXSyXd6b/hover-gradient-nav-bar/default/preview.1785522506520.png
- **Vidéo** : https://cdn.21st.dev/user_2y5Wd5l713ZIFYjX19aZXSyXd6b/hover-gradient-nav-bar/default/video.1785522521326.mp4

## Description
Barre de navigation flottante en bas de l'écran (dock), fond verre dépoli (blur), 8 entrées avec icônes. Se colle en pleine largeur sur mobile.

## Animations présentes
- Flip 3D de chaque entrée au survol (rotateX avant/arrière, ressort)
- Halo radial coloré par item qui grossit (scale x2) au survol
- Icônes qui prennent la couleur de l'item au survol

## Palette de couleurs
Bleu, orange, violet, vert, rouge, teal, ambre ; fond blanc/noir translucide.

## Proximité Vitrea
Moyenne : barre en verre dépoli avec icônes et halos colorés, mais dock en bas plutôt que pilule centrée en haut.

## Pourquoi pour tes dashboards
- Navigation mobile/tablette d'un dashboard superviseur : Accueil, Alertes (QS/abandons), Messages, Analytics (CA, marge), Profil.
- Une couleur par rubrique aide à repérer vite la vue téléphonie vs la vue financière.

## Dépendances npm
`framer-motion`, `lucide-react`, Tailwind CSS.

## Fichiers locaux manquants
Aucun (le demo importe `@/components/ui/hover-gradient-nav-bar`, soit `component.tsx`).

## Note
Le premier composant du jour (Animated Sidebar, id 21517) a été récupéré mais rejeté : monochrome (règle « Coloré »). Il n'est pas conservé.
