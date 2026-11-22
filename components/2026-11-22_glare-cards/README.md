# Glare Cards

- **Date** : 2026-11-22
- **Auteur** : daiwiikharihar — https://21st.dev/@daiwiikharihar/components/glare-cards
- **ID** : 10904
- **Catégorie** : dashboard, kpi, charts
- **Type** : glare-card-grid
- **Style** : neon
- **Aperçu** : https://cdn.21st.dev/user_332oxzW8MyPod4IDIdKq9rbPYuk/glare-cards/default/preview.1787320620976.png
- **Vidéo** : https://cdn.21st.dev/user_332oxzW8MyPod4IDIdKq9rbPYuk/glare-cards/default/video.1787320632358.mp4

## Description
Grille de dashboard sombre (fond #050505) faite de cartes `GlareCard` : chaque carte s'incline en 3D selon la position du curseur, avec un reflet radial et un liseré lumineux qui suivent la souris. La démo assemble 3 cartes : une carte KPI « Live Flow » avec grosse valeur (82 %) et graphique en aires Recharts, une carte média (image qui passe du noir et blanc à la couleur au survol) et une carte « Latent Response » avec valeur en ms et histogramme rose. Le composant est générique : `glareColor` règle la couleur du reflet et `tiltIntensity` l'inclinaison, et on peut y mettre n'importe quel contenu.

⚠️ **Limite par rapport au programme du jour** : c'est une **grille de cartes** de dashboard, **sans navigation** (ni sidebar ni barre du haut). Ce n'est donc pas une page complète au sens strict du §1. Voir la section « Sélection du jour ».

## Animations présentes
- Inclinaison 3D (rotateX / rotateY) pilotée par des ressorts framer-motion (`useSpring`, damping 25 / stiffness 150)
- Reflet radial qui suit le curseur (`useMotionTemplate`) en `mix-blend-soft-light`
- Liseré lumineux en `conic-gradient` qui apparaît au survol (effet « border beam »)
- Bande de brillance diagonale qui glisse en sens inverse de l'inclinaison
- Contenu soulevé en 3D (`translateZ(50px)`) avec ombre portée au survol
- Démo : en-tête qui apparaît en fondu + glissement, aires et barres Recharts qui se dessinent (2 s / 1,5 s), orbe bleue qui pulse, 3 points roses qui rebondissent, icône scintillante, zoom et colorisation de l'image au survol
- Respect de `prefers-reduced-motion`

## Palette de couleurs
Fond noir #050505, cartes zinc translucides (zinc-900/50, zinc-950/80) avec flou d'arrière-plan. Accents néon : émeraude #10b981 (aires + dégradé), bleu ciel rgba(56,189,248) (reflet carte média), bleu #3b82f6 / blue-600 (orbe et étincelle), rose #f43f5e (barres, icône, points). Orbes de fond bleu et émeraude floutés en `mix-blend-screen`.

## Pourquoi pour tes dashboards
- **Mur de supervision du centre d'appels** : une carte par KPI temps réel, avec une couleur néon par famille. Émeraude pour la QS ou le taux de décroché (aires sur la journée, de 00:00 à 23:59 comme dans la démo), rose pour le taux d'abandon ou le temps d'attente moyen (histogramme par tranche horaire), bleu pour l'occupation et la disponibilité des agents.
- **Rentabilité** : cartes « CA du jour », « Marge », « Coût par appel », avec un `glareColor` vert quand l'objectif est atteint et rose quand il est raté. Le reflet coloré devient un code visuel d'alerte.
- `GlareCard` sert d'enveloppe : on peut y mettre des jauges, des donuts ou les autres composants de la bibliothèque (Peak Chart, Shine Border Stats Card…) pour composer une page néon cohérente.
- Pour en faire une page complète, l'associer à une navigation déjà présente dans la bibliothèque (Sidebar dégradé 2737, Glow Menu 9404 ou Sliding Tabs 7877).

## Sélection du jour
Jour pair (22), donc programme « 2 dashboards complets ». Ambiance visée : `neon` (égalité neon / glass à 7, et le dernier ajout était glass). Le type `dashboard` est déjà présent plus de 2 fois, d'où le type distinct `glare-card-grid`. **Une seule récupération était disponible aujourd'hui** (`freeRetrievalsRemaining` = 1 au moment du `get_usage`). Elle a servi au candidat n° 1, le seul qui soit à la fois néon, coloré, animé et orienté dashboard. Les autres candidats classés (Dashboard Shell 43212, Financial Dashboard 8253, Dashboard Overview 8371, Stocks Dashboard 29424) sont des pages complètes mais d'un rendu probablement plus sobre. Ce sont des pistes pour un prochain jour pair.

## Dépendances npm
- `framer-motion`
- `recharts` (démo)
- `lucide-react` (démo)
- `next` (démo : `next/image`, l'hôte `cdn.21st.dev` doit être autorisé dans `next.config`)
- Tailwind CSS

## Fichiers locaux manquants
- `@/lib/utils` (fonction `cn`, l'utilitaire shadcn standard : `clsx` + `tailwind-merge`) : **manquant**
- La démo importe `@/components/ui/glare-cards`, c'est-à-dire `component.tsx`.
