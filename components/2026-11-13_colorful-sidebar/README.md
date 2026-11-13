# Sidebar (dégradé bleu → violet)

- **Date** : 2026-11-13
- **Auteur** : uniquesonu — https://21st.dev/@uniquesonu/components/sidebar
- **ID** : 2737
- **Catégorie** : navigation
- **Type** : sidebar
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/uniquesonu/sidebar/default/preview.1785194012970-da6feec3-bae3-4bab-ae78-5a8d61a40c11.png
- **Vidéo** : https://cdn.21st.dev/uniquesonu/sidebar/default/video.1785194012970-da6feec3-bae3-4bab-ae78-5a8d61a40c11.mp4

## Description
Sidebar d'application sombre (dégradé ardoise vertical) rétractable : pleine largeur (256 px) ou rail d'icônes (80 px) sur desktop, tiroir coulissant avec overlay et bouton hamburger sur mobile. L'élément actif est rempli d'un dégradé bleu → violet avec une pastille blanche. Logo et avatar en dégradé, zone de contenu d'exemple avec 3 cartes.

## Animations présentes
- Rétractation / extension de la largeur (transition 300 ms ease-in-out) et décalage synchronisé du contenu
- Chevron qui pivote de 180° au repli
- Tiroir mobile qui glisse depuis la gauche (`translate-x`), overlay en fondu
- Transitions de couleur au survol des entrées (fond, icône, texte)
- Animations en CSS/Tailwind uniquement (pas de framer-motion)

## Palette de couleurs
Fond ardoise #0f172a → #1e293b ; élément actif et logo en dégradé bleu #2563eb → violet #9333ea ; avatar vert #4ade80 → bleu #3b82f6 ; textes blanc / slate-300.

## Pourquoi pour tes dashboards
- Squelette de navigation pour un cockpit centre d'appels : entrées « Temps réel », « QS & abandons », « Agents », « Productivité », « CA & marge », « Paramètres ».
- Le mode rail d'icônes libère de la place pour les graphiques sur un écran mural ; le tiroir mobile sert aux superviseurs en déplacement.
- À combiner avec les cartes et graphiques colorés de la bibliothèque (remplacer la zone de contenu d'exemple).

## Justification anti-redondance
Type `sidebar` présent une seule fois (Sidebar de wensity, 2026-10-10, style sobre). Celle-ci est la 2e, avec un style coloré (dégradé bleu → violet), donc autorisée.

## Rotation
Rang 1 (sidebar) : seul rang non couvert depuis le dernier tour complet. Ambiance du jour `neon` (la moins représentée) : aucune sidebar néon/glow réellement colorée trouvée ; celle-ci est sombre à accents dégradés vifs, classée `colore`.

## Dépendances npm
`lucide-react`, Tailwind CSS.

## Fichiers locaux manquants
Aucun. Le demo importe `@/components/ui/sidebar` (soit `component.tsx`) ; attention au conflit de nom avec le `sidebar` officiel de shadcn s'il est installé. Les liens `href` ne sont pas utilisés (boutons) : brancher le routeur au besoin.
