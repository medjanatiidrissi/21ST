# Halo Notification

- **Date** : 2026-11-13
- **Auteur** : cult-ui — https://21st.dev/@cult-ui/components/halo-notification
- **ID** : 34891
- **Catégorie** : live, navigation
- **Type** : notification
- **Style** : neon
- **Aperçu** : https://cdn.21st.dev/cult-ui/halo-notification/default/preview.1790875906070-08de8bac-4b3d-4f4a-8c9f-dba0fe475725.png
- **Vidéo** : https://cdn.21st.dev/cult-ui/halo-notification/default/video.1790875906070-08de8bac-4b3d-4f4a-8c9f-dba0fe475725.mp4

## Description
Carte de notification / alerte translucide (backdrop-blur) entourée d'un halo de couleurs vives qui ondule sous la carte. Au survol, une traînée lumineuse néon fait le tour de la bordure. Le titre et le texte apparaissent caractère par caractère. Trois variantes de halo : `default` (multicolore), `success` (vert/turquoise), `destructive` (rouge/rose). Utilisable seule avec `AnimatePresence` ou dans un toast Sonner (`toast.custom`).

## Animations présentes
- Entrée / sortie en glissé + fondu (`slideFrom` top ou bottom, 200 ms)
- Trois blobs de dégradé flous qui se déplacent en boucle sous la carte (4 à 6 s, infini)
- Traînée lumineuse qui parcourt le contour (`offset-path`, boucle 5,25 s) au survol / focus
- Révélation du texte lettre par lettre (stagger 18 ms)
- Respect de `prefers-reduced-motion`

## Palette de couleurs
- `default` : rose #ff0080, violet #7928ca, cyan #00d4ff, bleu #0070f3, jaune #f9cb28, rouge #ff4d4d
- `success` : émeraude #10b981, turquoise #14b8a6, vert menthe #34d399
- `destructive` : rouge #dc2626, rose #f43f5e, carmin #be123c
- Fond de carte : `var(--card)` translucide (s'adapte au thème clair/sombre ; sur fond sombre, effet néon maximal)

## Pourquoi pour tes dashboards
- **Alertes temps réel du plateau** : « QS sous 80 % sur la file Support » (variante `destructive`), « Taux d'abandon revenu sous 5 % » (`success`), « 12 appels en attente » (`default`).
- **Alertes financières** : objectif de CA mensuel atteint (`success`), marge d'un client sous le seuil (`destructive`).
- Le halo coloré attire l'œil du superviseur sur un écran mural sans pop-up bloquant ; les variantes couleur codent la gravité.

## Rotation
Rang 2 (barre du haut : recherche, **notifications**, profil). Le type `navbar` étant déjà présent 2 fois, on prend ici le bloc « notifications » de la barre du haut, nouveau type `notification`.

## Dépendances npm
`motion` (motion/react), `@base-ui/react`, `lucide-react`, Tailwind CSS v4 (utilise `color-mix`, `w-88`, variantes `fine-hover:`).

## Fichiers locaux manquants
Aucun fichier `./xxx`. Import `@/lib/utils` (`cn`, utilitaire shadcn standard) à fournir. Le demo importe `@/components/ui/halo-notification` (soit `component.tsx`). La variante Tailwind personnalisée `fine-hover:` (hover sur pointeur fin) doit être déclarée dans le CSS (`@custom-variant fine-hover (@media (hover: hover) and (pointer: fine))`), sinon ces classes sont ignorées. Les variables `--card`, `--muted`, `--border`, `--ring` viennent du thème shadcn.
