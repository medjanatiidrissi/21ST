# Date Range Picker

- **Récupéré le** : 2026-10-09
- **Auteur** : [@kuratlielia](https://21st.dev/@kuratlielia/components/date-range-picker)
- **ID 21st (démo)** : 35052
- **Catégories** : Navigation · Filtres
- **Aperçu** : https://cdn.21st.dev/user_registry_kuratlielia_1790903117010/date-range-picker/default/preview.1790977780172.webp

## Description

Sélecteur de période : le bouton déclencheur se transforme en panneau avec deux mois de calendrier et une colonne de préréglages (Aujourd'hui, Hier, 7 derniers jours, 30 derniers jours, ce mois, mois dernier, trimestre, année en cours). Surbrillance animée de la plage, navigation clavier complète, bornes `minDate` / `maxDate`, `weekStartsOn` (lundi possible) et `locale` configurables, mode contrôlé ou non.

## Pourquoi pour tes dashboards

- **Téléphonie** : filtrer QS, taux d'abandon, occupation et productivité sur « Aujourd'hui », « Hier » ou une semaine précise (`weekStartsOn={1}`, `locale="fr-FR"`).
- **CA / rentabilité** : comparer un mois, un trimestre ou l'année en cours (« Year to date ») pour le chiffre d'affaires et la marge.

## ⚠️ Fichiers manquants

Le composant importe `./date-range-picker-utils/motion-tokens` (`motionTokens` : `blur`, `ease.enter`, `ease.standard`, `spring.morph`) et `./date-range-picker-utils/date-range-picker.module.css` (styles). 21st ne renvoie que le fichier principal. Pour les obtenir :

```bash
npx shadcn@latest add "https://21st.dev/r/kuratlielia/date-range-picker?api_key=$API_KEY_21ST"
```

## Installation

```bash
npm i motion lucide-react
```
