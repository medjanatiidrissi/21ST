# 3D Frosted Glass Dock

- **Date** : 2026-11-21
- **Auteur** : ghufrnainun — https://21st.dev/@ghufrnainun/components/3d-frosted-glass-dock
- **ID** : 46721
- **Catégorie** : navigation
- **Type** : dock
- **Style** : glass
- **Aperçu** : https://cdn.21st.dev/user_3HRmzT39o45UJYRJMpJ0rlURqb7/3d-frosted-glass-dock/default/preview.1795176188923.webp
- **Vidéo** : https://cdn.21st.dev/user_3HRmzT39o45UJYRJMpJ0rlURqb7/3d-frosted-glass-dock/default/video.1795176192605.mp4

## Description
Dock façon macOS en verre dépoli 3D : plateau translucide avec reflets latéraux, liseré lumineux et reflet des icônes sous le dock. 8 applications par défaut (Apps, Projects, About, Resume, Journal, Notes, Settings, Contact), chacune avec sa couleur d'accent, sa lueur de reflet et une icône dessinée en SVG. Infobulle (titre + sous-titre) au survol, point « app ouverte » sous les icônes actives, réglages exposés (`magnification`, `influenceRadius`, `maxLift`, `reflectionOpacity`, `enableBounce`). Liste d'apps personnalisable (`DockAppItem` : `label`, `subtitle`, `accentColor`, `icon`, `onClick`, `href`).

## Animations présentes
- Grossissement « fisheye » des icônes selon la proximité du curseur (lissage smoothstep), avec soulèvement vertical
- Moteur de ressorts maison (Euler semi-implicite sous-échantillonné, stiffness 460 / damping 36) piloté en `requestAnimationFrame` sur une couche GPU dédiée, sans framer-motion
- Rebond de l'icône au clic (`enableBounce`)
- Mode `autoDemo` : vague de grossissement automatique tant que l'utilisateur n'interagit pas
- Micro-animation propre à chaque icône au survol : tuiles qui s'éclatent (Apps), terminal qui avance (Projects), buste qui se penche (About), document qui se soulève (Resume), écriture calligraphique en direct (Journal), crayon qui dessine (Notes), molettes qui roulent (Settings), sceau de cire qui saute et lettre qui sort (Contact)
- Point vert qui pulse dans la pastille de la démo ; respect de `prefers-reduced-motion`

## Palette de couleurs
Accents : indigo #635bff, cyan #22d3ee, magenta #c0268d, bleu #2563eb, or #d4a64a, ambre #f59e0b, lavande #818cf8, corail #e15b72. Verre blanc translucide (rgba 255,255,255 de 0,05 à 0,58), fonds d'icônes marine profond (#12142e, #151933, #222642). Fond de démo en dégradé pastel bleu → lavande → menthe → rose (#6F92E1 → #B0BBEF → #B2D9D4 → #D97AA2).

## Pourquoi pour tes dashboards
- Barre de lancement d'un cockpit centre d'appels : « Temps réel » (flux d'appels), « QS & abandons », « Agents » (dispo / occupation), « Productivité », « CA & marge », « Objectifs », « Paramètres ». Une couleur d'accent par rubrique distingue tout de suite les vues téléphonie et les vues financières.
- Le point « app ouverte » peut signaler les vues qui ont une alerte en cours (par exemple QS sous le seuil ou taux d'abandon trop élevé).
- Le mode `autoDemo` met un peu de vie sur un écran mural de plateau quand personne n'interagit.

## Proximité Vitrea
**Forte** : verre dépoli à reflets, effet 3D, grands arrondis, icônes rondes colorées et animations au survol. C'est l'esprit de la barre de navigation et du rail d'icônes Vitrea. Pour s'en rapprocher encore, poser le dock sur un fond anthracite plutôt que sur le dégradé pastel de la démo.

## Rotation et anti-redondance
Jour impair, rangs du jour : 1 (Sidebar) puis 2 (Navbar). Les types `sidebar` et `navbar` sont déjà présents 2 fois chacun. Le 1er candidat (Rail Panel Sidebar, id 44858) a été récupéré puis rejeté : il est monochrome (tokens shadcn par défaut). Pour le rang 2, les 2 navbars existantes sont déjà en `glass`, donc l'exception « style radicalement différent » n'est pas justifiable un jour glass. On est donc passé au rang 3 (dock / menu animé). Le type `dock` n'était présent qu'une fois (Hover Gradient NavBar, dock à plat avec flip 3D), alors que celui-ci est un vrai dock macOS avec grossissement à ressorts et icônes animées.

## Dépendances npm
- `react` uniquement (aucune bibliothèque d'animation ni d'icônes)
- Tailwind CSS (utilisé dans la démo)

## Fichiers locaux manquants
Aucun : la démo importe `@/components/ui/3d-frosted-glass-dock`, c'est-à-dire `component.tsx`. Les styles sont injectés via `<DockStyleTag />`, exporté par le composant.
