# Aurora Flow Chart

- **Date** : 2026-11-17
- **Auteur** : nikolas-sapa — https://21st.dev/@nikolas-sapa/components/chart-area-aurora
- **ID** : 32922
- **Catégorie** : charts
- **Type** : area-chart
- **Style** : colore
- **Aperçu** : https://cdn.21st.dev/nikolas-sapa/chart-area-aurora/default/preview.1790475185816-aef63da5-63e3-4732-949f-f856a9803cb8.png
- **Vidéo** : https://cdn.21st.dev/nikolas-sapa/chart-area-aurora/default/video.1790475185816-aef63da5-63e3-4732-949f-f856a9803cb8.mp4

## Description
Graphique en aires rendu en Canvas 2D dont le remplissage est un « rideau d'aurore boréale ». La hauteur de chaque colonne suit la série, et la teinte glisse du cyan (série en baisse) au magenta (série en hausse) selon la pente locale. Le bord supérieur ondule en continu (bruit 2 octaves). Infobulle accrochée au point le plus proche avec valeur et delta (Δ), réticule à ressort, navigation clavier (flèches gauche/droite), région `aria-live`. Fonctionne sans props (série 24 h par défaut).

## Animations présentes
- Apparition : chaque colonne monte depuis la ligne de base avec un décalage de 4 ms de gauche à droite (courbe cubic-bezier 0.22, 1, 0.36, 1)
- Mise à jour des données : glissement fluide de chaque colonne vers sa nouvelle hauteur
- Bord supérieur ondulant en permanence (dérive lente, effet aurore vivante)
- Réticule qui suit le pointeur avec un ressort critique (k = 200)
- Fondu de l'infobulle ; boucle rAF mise en pause hors écran, 30 fps au repos, image fixe si `prefers-reduced-motion`

## Palette de couleurs
- Rampe froid → chaud : cyan `hsl(178, 92 %, 60 %)` → magenta `hsl(318, 92 %, 60 %)` sur fond sombre ; `hsl(192, 80 %, 37 %)` → `hsl(326, 80 %, 37 %)` sur fond clair
- Dégradé vertical d'opacité (falloff pow 1.6) + liseré lumineux sur la crête
- Point actif : `--ns-accent` (défaut `#006bff`) ; grilles et textes issus des tokens `--border`, `--foreground`, `--background`

## Pourquoi pour tes dashboards
- **Volume d'appels par heure** (la série par défaut est justement 00:00 → 23:00) : la couleur montre immédiatement les phases de montée (magenta) et de décrue (cyan) du trafic entrant ; l'infobulle donne le Δ d'une heure à l'autre.
- **Temps d'attente / taux d'abandon intrajournalier** : repérer d'un coup d'œil les pics de charge et les créneaux où la QS se dégrade.
- **Chiffre d'affaires ou marge mensuelle** : les phases de croissance ressortent en chaud, les baisses en froid ; `formatValue` permet d'afficher en MAD/€.
- Effet « vivant » idéal pour un écran mural de plateau.

## Proximité Vitrea
**Moyenne** : correspond au widget « graphique en aires » de Vitrea (gros graphique qui se dessine, ambiance sombre lumineuse), mais il n'y a qu'une série (pas de série en pointillés) et pas de carte en verre dépoli : à poser dans une carte glass pour s'en rapprocher.

## Rotation et anti-redondance
Jour impair → rang 5 (graphique animé), ambiance du jour `glass` (la moins représentée). Type `area-chart` présent 1 seule fois (Area Chart, sobre) : autorisé. Aucun composant glass coloré pertinent trouvé pour ce rang ; celui-ci est classé `colore`.
Le 1er candidat (Tweenly Chart Radial, id 39828) a été récupéré puis **écarté** : palette par défaut monochrome (nuances d'un seul accent + hachures), contraire à la règle « Coloré ». Le quota du jour (2) étant épuisé, un seul composant est ajouté aujourd'hui.

## Dépendances npm
Aucune (React uniquement). Tailwind CSS pour les classes.

## Fichiers locaux manquants
Aucun import `./xxx`. Classes Tailwind personnalisées à définir dans le thème : `text-ns-muted`, `bg-ns-muted/40`, `ring-ns-accent/60`, `bg-surface` (et variable CSS `--ns-accent`). Le demo importe `@/components/ui/chart-area-aurora` (soit `component.tsx`).
