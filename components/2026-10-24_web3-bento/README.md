# Web3Bento

- **Récupéré le** : 2026-10-24
- **Auteur** : [@romanvasnev](https://21st.dev/@romanvasnev/components/web3-bento)
- **ID 21st (démo)** : 40327
- **Catégories** : dashboard · KPI · graphiques · live
- **Type** : dashboard (dashboard complet, bento multi-tuiles)
- **Style** : neon (dark mode, accent lime, glow)
- **Aperçu** : https://cdn.21st.dev/user_3K39GYcPPfHdBsR0GrmoW5VHh9S/web3-bento/default/preview.1792599037790.webp
- **Vidéo** : https://cdn.21st.dev/user_3K39GYcPPfHdBsR0GrmoW5VHh9S/web3-bento/default/video.1792599004378.mp4

## Description

Dashboard bento complet, sombre avec accent lime : patrimoine net avec compteur et bandeau de PnL sur 30 jours, pile de cartes qui se replient sous un panneau givré, jauge de gas en direct, graphique portefeuille vs benchmark (1S / 1M / 1A), barre d'allocation, tuile de staking avec gains qui s'accumulent en temps réel, plage de liquidité avec prix en direct, flux de blocs et activité récente. Toutes les données passent par des props, zéro dépendance.

## Animations présentes

- Compteur du patrimoine qui défile (count-up), barres de PnL qui montent en cascade
- Courbe du graphique qui se dessine (stroke-dashoffset), curseur de survol synchronisé
- Pile de cartes avec ressorts (clic pour amener une carte devant) et film holographique animé
- Jauge de gas à aiguille animée, valeurs mises à jour toutes les 2 s
- Gains de staking qui défilent toutes les 100 ms, barre de prochain paiement
- Flux de blocs temps réel (nouveau bloc toutes les 3 s), liste d'activité en entrée décalée
- Respecte `prefers-reduced-motion`

## Palette de couleurs

Lime vif `oklch(0.89 0.2 128)` en accent principal, lilas `oklch(0.74 0.12 300)` en accent secondaire, cartes dégradées ambre/corail, violet et lime/émeraude, fond sombre.

## Pourquoi pour tes dashboards

- **Téléphonie** : la structure bento sert de modèle pour une page « Pilotage du centre » : tuile héros (volume d'appels du jour + bandeau journalier du taux de QS), jauge (occupation ou taux d'abandon à la place du gas), flux live (derniers appels / statuts agents à la place des blocs), liste d'activité (incidents, rappels).
- **CA / rentabilité** : héros = CA cumulé avec variation 30 j, graphique « Réalisé vs objectif » (à la place de portefeuille vs ETH), barre de répartition du CA par client ou activité, tuile pleine couleur pour la marge / un objectif atteint.

## Fichiers manquants

Aucun fichier local `./xxx` manquant. La démo importe `@/components/ui/web3-bento` (c'est `component.tsx` une fois installé). Utilise les variables de thème shadcn (`--color-card`, `--color-border`, `--color-muted`, `--color-foreground`…) et un conteneur `dark`.

## Dépendances

Aucune dépendance npm (React + Tailwind uniquement).

## Installation

```bash
npx shadcn@latest add "https://21st.dev/r/romanvasnev/web3-bento?api_key=$API_KEY_21ST"
```
