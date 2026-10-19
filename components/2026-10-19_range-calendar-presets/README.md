# Range Calendar With Presets

- **Récupéré le** : 2026-10-19
- **Auteur** : [@sean0205](https://21st.dev/@sean0205/components/c-calendar-16)
- **ID 21st (démo)** : 29224
- **Catégories** : Navigation (sélecteur de dates, filtres)
- **Aperçu** : https://cdn.21st.dev/sean0205/c-calendar-16/default/preview.1790053698032-a69ff4ad-5b99-4260-9040-7d771d34f5d0.png

## Description

Calendrier de sélection de plage de dates avec une colonne de préréglages à gauche : Aujourd'hui, Hier, 7 derniers jours, 30 derniers jours, mois en cours, mois dernier, année en cours, année dernière. Les dates futures sont désactivées. Sur mobile, les préréglages passent sous le calendrier.

## Pourquoi pour tes dashboards

- **Téléphonie** : filtrer les KPIs (QS, abandons, occupation) sur « Hier », « 7 derniers jours » ou « Mois en cours » en un clic.
- **CA / rentabilité** : comparer le CA et la marge du mois en cours au mois dernier, ou l'année en cours à l'année dernière.

## ⚠️ Fichiers manquants

Le composant importe `@/components/ui/c-calendar-16-utils/calendar`, un wrapper de calendrier (react-day-picker) que 21st ne renvoie pas. Il se récupère avec :

```bash
npx shadcn@latest add "https://21st.dev/r/sean0205/c-calendar-16?api_key=$API_KEY_21ST"
```

Les composants shadcn `button` et `card` sont des fichiers standards.

## Installation

```bash
npm i date-fns@4.1.0 react-day-picker@8.10.1 lucide-react class-variance-authority @radix-ui/react-slot
```
