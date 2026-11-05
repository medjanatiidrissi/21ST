# Live Notification Feed

- **Date** : 2026-11-05
- **Auteur** : [@dhxwhy](https://21st.dev/@dhxwhy/components/live-notification-feed)
- **Id** : 36949
- **Catégorie** : Widget temps réel / live (rang 7 de la rotation)
- **Type** : `live-feed`
- **Style** : colore (chaque alerte teintée de sa propre couleur de marque)
- **Aperçu** : https://cdn.21st.dev/user_35e5ygDqQuDYzujLgyG9331zPPO/live-notification-feed/default/preview.1791559687978.webp
- **Vidéo** : https://cdn.21st.dev/user_35e5ygDqQuDYzujLgyG9331zPPO/live-notification-feed/default/video.1791559670206.mp4

## Description

Centre de notifications où chaque alerte « joue » son information à l'arrivée : chiffres qui défilent pour un paiement, anneau qui se referme en rafale pour un objectif, bulle de chat qui tape, colis ou voiture qui avance, panneau de porte qui bascule. Huit types prêts à l'emploi. Les nouveaux éléments arrivent en haut avec un balancement de cloche et un compteur de non-lus ; le survol met le flux en pause ; un clic marque comme lu et rejoue l'animation. Tu peux fournir tes propres éléments et en ajouter en continu. Repli « reduced-motion » inclus.

## Animations présentes

- Entrée des cartes en haut du flux, cloche qui oscille, compteur de non-lus.
- Chiffres qui défilent (paiement), anneau qui se ferme, bulle qui tape, colis/voiture en déplacement, panneau qui bascule.
- Pause au survol, rejeu au clic, autoplay en boucle réglable (`autoplay`, `interval`, `initial`, `loop`).
- Animations en CSS/React (sans bibliothèque d'animation).

## Palette de couleurs

Chaque type d'alerte a sa teinte propre (vert paiement, bleu messages, etc.) sur des tokens de thème clair/sombre.

## Pourquoi pour tes dashboards

- **Téléphonie** : flux d'événements du plateau en direct (pic d'attente, seuil d'abandon franchi, agent passé en pause, SLA atteint ou menacé), avec compteur de non-lus pour le superviseur.
- **CA / rentabilité** : alertes « contrat signé », « objectif mensuel atteint » (anneau qui se ferme), « paiement reçu » avec montant qui défile.

## Dépendances npm

`react` uniquement (le composant utilise `cn`-free React pur ; le demo importe `@/components/ui/live-notification-feed`).

## Fichiers locaux manquants

Aucun. Le demo importe le composant via l'alias `@/components/ui/live-notification-feed` (à renommer selon ton arborescence).
