# Liquid Glass Navbar

- **Date** : 2026-11-11
- **Auteur** : gughigug — https://21st.dev/@gughigug/components/liquid-glass-navbar
- **ID** : 43059
- **Catégorie** : navigation
- **Type** : navbar
- **Style** : glass
- **Aperçu** : https://cdn.21st.dev/user_3F5lLma84xIPGAIgJ4L79Ee7KwG/liquid-glass-navbar/default/preview.1793028256926.webp
- **Vidéo** : https://cdn.21st.dev/gughigug/liquid-glass-navbar/default/video.1793014857612-a7b9b9b6-7886-45f4-8b2c-9978d8a5b5fa.mp4

## Description
Barre de navigation en pilule de « verre liquide » (style Apple). L'onglet actif est une goutte d'eau rendue par un petit shader WebGL : elle s'étire vers l'entrée choisie, se divise en gouttelettes sur les longs sauts puis se reforme avec une onde. Repli CSS sans WebGL, tons clair et sombre, mode icônes seules, son optionnel.

## Animations présentes
- Goutte active physique (ressorts) qui glisse, s'étire et se scinde en gouttelettes
- Ondes (ripples) à chaque clic et ménisque qui suit le curseur
- Vaguelettes ambiantes et caustiques dans la pilule
- Une micro-scène par icône : avion qui décolle avec traînée, goutte qui rebondit et éclabousse, globe qui tourne, maison qui sautille (porte qui s'allume), avatar qui salue
- Réfraction du fond (SVG displacement) sur Chrome/Edge ; respecte `prefers-reduced-motion`

## Palette de couleurs
Verre translucide blanc, reflets irisés arc-en-ciel sur les bords de la goutte (fresnel), teinte bleu eau (#00A2FF, bleu 0/107/199), lueur jaune pâle (#FFF3A8) puis cyan sur l'icône Accueil. Fond de démo bleu glacier (#DCEBF5) ; ton `dark` pour fonds sombres.

## Proximité Vitrea
Moyenne : pilule de verre centrée avec onglet actif qui glisse, comme la barre d'onglets de Vitrea ; mais pas de logo pastille, de notifications ni d'avatar intégrés, et la démo est claire (le ton `dark` permet de la poser sur un fond anthracite).

## Pourquoi pour tes dashboards
- Barre d'onglets principale d'un dashboard centre d'appels : Live, QS, Abandons, Agents, CA. La goutte qui glisse rend le changement de vue très lisible sur écran mural.
- Mode `compact` (icônes seules) pour une barre flottante en bas de l'écran sur tablette superviseur.
- À remplacer : icônes Flights/Weather par téléphone, casque, euro, graphique.

## Justification anti-redondance
Type `navbar` présent 1 fois (LumaBar, 2026-10-25) : passe à 2, sous la limite. Style très différent : goutte d'eau WebGL physique au lieu d'un indicateur à dégradé.

## Dépendances npm
Aucune (React seul). Pas de Tailwind requis : styles injectés via une balise `<style>`.

## Fichiers locaux manquants
Aucun fichier local `./xxx`. Le demo importe `@/components/ui/liquid-glass-navbar` (soit `component.tsx`).
