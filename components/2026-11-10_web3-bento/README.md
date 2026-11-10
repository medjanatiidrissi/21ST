# Web3Bento

- **Date** : 2026-11-10
- **Auteur** : romanvasnev — https://21st.dev/@romanvasnev/components/web3-bento
- **ID** : 40327
- **Catégorie** : dashboard, kpi, charts, live
- **Type** : dashboard (variante bento, thème sombre)
- **Style** : neon
- **Aperçu** : https://cdn.21st.dev/user_3K39GYcPPfHdBsR0GrmoW5VHh9S/web3-bento/default/preview.1792599037790.webp
- **Vidéo** : https://cdn.21st.dev/user_3K39GYcPPfHdBsR0GrmoW5VHh9S/web3-bento/default/video.1792599004378.mp4
- **Proximité Vitrea** : non applicable (ambiance neon).

> Remarque : le type `dashboard` existait déjà (3 fois). Exception justifiée : mosaïque bento sombre à accent lime avec widgets live (jauge, staking, flux de blocs), radicalement différente des dashboards existants. Une seule récupération aujourd'hui : le quota gratuit était déjà à 1/2 au démarrage.

## Description
Dashboard bento sombre à accent lime/lilas : net worth avec bande de PnL sur 30 jours, pile de cartes, jauge de gas en direct, graphique portefeuille vs benchmark, barre d'allocation, tuile de staking avec gains en temps réel, plage de liquidité, flux de blocs et activité.

## Animations présentes
Compteur qui défile, barres PnL qui montent en cascade, courbe qui se dessine, jauge animée, pile de cartes avec ressort et film holographique, barre d'allocation animée, gains qui s'accumulent en direct, flux de blocs défilant, spinner de statut.

## Palette
Lime vif (oklch 0.89 0.2 128), lilas (0.74 0.12 300), cartes ambre/corail, violet, vert ; fond sombre.

## Pourquoi pour tes dashboards
- Téléphonie : la bande PnL quotidienne devient volume d'appels / taux de service par jour ; la jauge de gas devient jauge d'occupation ou de taux d'abandon ; le flux de blocs devient flux d'appels en temps réel ; l'activité onchain devient dernières interactions/incidents.
- CA : net worth + PnL 30 j → CA cumulé et variation ; « Portfolio vs ETH » → CA vs objectif ; allocation → répartition du CA par client ; staking → marge/rendement en direct.

## Dépendances npm
Aucune (React + Tailwind uniquement, tokens shadcn : `bg-card`, `border-border`, `--color-*`).

## Fichiers locaux manquants
Aucun (le demo importe `@/components/ui/web3-bento`, à adapter au chemin local).
