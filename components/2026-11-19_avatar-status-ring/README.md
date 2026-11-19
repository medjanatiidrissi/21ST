# Avatar Status Ring

- **Date** : 2026-11-19
- **Auteur** : dhxwhy — https://21st.dev/@dhxwhy/components/avatar-status-ring
- **ID** : 44856
- **Catégorie** : live
- **Type** : presence-ring
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/user_35e5ygDqQuDYzujLgyG9331zPPO/avatar-status-ring/default/preview.1794235275056.webp
- **Vidéo** : https://cdn.21st.dev/dhxwhy/avatar-status-ring/default/video.1794235278500.mp4

## Description
Présence d'une personne dessinée comme un **anneau autour de l'avatar** (au lieu d'un simple point) : plein = en ligne, pointillés = absent, rouge = occupé, gris = hors ligne. L'anneau s'épaissit avec le niveau de voix pendant que la personne parle (`speaking`) et se remplit dans le sens horaire pendant un envoi (`uploading`). Statut, niveau et progression sont pilotés par props ; couleurs surchargeables par statut (`tone`). Inclut `AvatarStatusRingGroup` (pile d'avatars), une silhouette de repli, `aria-label`, mode clair/sombre et reduced motion. La démo simule une **grille d'appel** avec 4 participants (un qui parle, un upload), sans requête réseau.

## Animations présentes
- Changement de statut animé : couleur, motif de pointillés et épaisseur de l'anneau (Web Animations API, `ring.animate`)
- Épaisseur qui suit le niveau de voix en continu (boucle `requestAnimationFrame` avec lissage) + **halo** qui pulse vers l'extérieur
- Anneau de progression qui se remplit pendant l'upload
- Pastille d'icône (micro, horloge, moins, flèche, coche) qui apparaît/disparaît en scale ; coche verte à la fin d'un upload
- Infobulle de statut au survol ; transitions de couleur de 300 ms environ

## Palette de couleurs
- En ligne / parle : `--color-chart-2` (vert/teal shadcn)
- Absent : `--color-chart-5` (clair) / `--color-chart-3` (sombre), via `--asr-away`
- Occupé : `--color-destructive` (rouge)
- Upload : `--color-chart-1` (orange/bleu selon le thème)
- Hors ligne : `--color-border` (gris)
Multicolore par statut, entièrement personnalisable via `tone={{ online: "#22c55e", busy: "#f43f5e", ... }}`.

## Pourquoi pour tes dashboards
- **Statut temps réel des agents** du plateau : disponible (en ligne), en pause (absent), en communication (`speaking`, l'anneau bat avec la voix), en post-appel / ACW (occupé), déconnecté. Mappe directement les états de l'ACD / Hermes.
- **Mur d'agents** pour le superviseur : `AvatarStatusRingGroup` par équipe, pour voir d'un coup d'œil la disponibilité et l'occupation.
- `uploading` + `progress` réutilisable pour une **progression vers l'objectif** (appels traités / objectif journalier, CA réalisé / objectif) autour de l'avatar d'un commercial.
- Widget live du rang 7 (statut des agents), complémentaire du Live Notification Feed et de la Halo Notification déjà présents.

## Proximité Vitrea
**Moyenne** : rappelle l'avatar rond de la barre de navigation Vitrea et ses badges, avec des animations douces (halo, pastilles). Pas d'effet verre en soi : à poser sur une carte glass sombre avec des `tone` néon pour s'en rapprocher.

## Rotation et anti-redondance
Jour impair, rang 7 (widget temps réel / statut des agents), juste après le rang 6. Type `presence-ring` absent de l'index. Aucun widget live en glassmorphism coloré trouvé : classé `colore`.

## Dépendances npm
- `react`
- `lucide-react` (icônes `ArrowUp`, `Check`, `Clock`, `Mic`, `Minus`, `UserRound`)
Aucune bibliothèque d'animation.

## Fichiers locaux manquants
Aucun import `./xxx`. Le demo importe `@/components/ui/avatar-status-ring` (= `component.tsx`). Tokens CSS shadcn attendus : `--color-chart-1/2/3/5`, `--color-destructive`, `--color-border`, `bg-muted`, `ring`. Les photos de la démo sont intégrées en base64.
