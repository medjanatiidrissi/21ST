# Underwater Dashboard

- **Date** : 2026-11-14
- **Auteur** : neebarp — https://21st.dev/@neebarp/components/underwater-dashboard
- **ID** : 46319
- **Catégorie** : dashboard · kpi · charts · live
- **Type** : live-dashboard
- **Style** : neon
- **Aperçu** : https://cdn.21st.dev/user_3J85Tz9o20j9Pzd2PIMzRqGlGBl/underwater-dashboard/default/preview.1794605519955.webp
- **Vidéo** : https://cdn.21st.dev/user_3J85Tz9o20j9Pzd2PIMzRqGlGBl/underwater-dashboard/default/video.1794605513155.mp4

## Description
Vrai dashboard de ventes en HTML (marque, onglets, champ de recherche fonctionnel, avatar, compteur de CA « live » avec variation et comparaison à la veille, graphique en aires, 4 KPIs avec deltas, liste de commandes en temps réel) posé au fond d'une piscine carrelée. Sur Chrome 157+, l'API HTML-in-Canvas dessine le DOM vivant dans une texture WebGL et une simulation de vagues le réfracte (caustiques, reflets). Sur les autres navigateurs, le même dashboard s'affiche en HTML simple sur une piscine immobile. Toutes les données passent par des props (`revenue`, `growth`, `kpis`, `orders`, `incoming`, `chartLabels`, `tabs`, `accent`, `theme`…). Suit le thème shadcn (clair par défaut, piscine de nuit bleu marine sous un ancêtre `.dark`) ou `theme="light" | "dark"`.

## Animations présentes
- Compteur de CA qui monte en continu, nouvelles commandes qui glissent dans la liste (surlignage dégradé de la ligne neuve)
- Simulation d'eau WebGL (`requestAnimationFrame`) : sillage qui suit le pointeur, éclaboussure au clic, caustiques et reflets
- Lecture automatique scénarisée en boucle (sillage, recherche tapée avec curseur clignotant, commande qui arrive, pluie de gouttes), reprise après 6 s d'inactivité
- Pastille « live » avec halo, badge d'information ; pause hors écran / onglet caché ; `prefers-reduced-motion` → image fixe

## Palette de couleurs
Mode sombre (ambiance néon) : fond bleu nuit (#0a1634 / cartes #112352), eau marine (#06142e, carreaux #0b2c50 / #0e3660), glow cyan (#4fd0ff), vert menthe néon (#4ff0b0 / #5cffa8), accent orange-corail (#FF6A4D), jaune (#ffc04d), avatar en dégradé bleu → violet (#2a6bff → #7a4dff). Commandes colorées par ville : rouge #ff4b36, bleu #1f8fff, vert #0f9f6e, violet #7a4dff, orange #ff9a3c, rose #e0407a, turquoise #14a3b8. Mode clair : piscine turquoise ensoleillée (#6cc9d8 / #86d6e2) et dashboard crème (#fbf6ec). ⚠️ Pour l'ambiance néon, forcer `theme="dark"`.

## Pourquoi pour tes dashboards
- **CA / rentabilité** : le compteur « Revenue today · live » + variation vs veille est un écran mural de CA du jour tout prêt ; les 4 KPIs (`kpis`) deviennent marge, coût par appel, CA par client, taux de facturation ; le graphique en aires suit le CA heure par heure.
- **Téléphonie** : la liste « Live orders » se transforme en flux d'appels entrants (file / client à la place de la ville, durée ou temps d'attente à la place du montant, couleur par file ou par statut) ; les KPIs affichent QS, taux d'abandon, agents disponibles, occupation ; la recherche filtre par file ou par agent.
- Effet « wow » idéal pour un écran TV de plateau (lecture automatique en boucle, sans interaction).

## Justification anti-redondance
Le type générique `dashboard` est déjà présent 4 fois : jour pair, la routine impose des dashboards complets. Celui-ci est classé `live-dashboard`, style radicalement différent des exemplaires existants : premier dashboard **temps réel** (CA qui défile + flux de commandes entrantes) rendu à travers une simulation d'eau WebGL, sans aucune dépendance.

## Dépendances npm
Aucune (React uniquement). Styles injectés par le composant (pas de Tailwind requis). L'effet d'eau nécessite Chrome 157+ (repli HTML ailleurs).

## Fichiers locaux manquants
Aucun import local `./xxx`. Le demo importe `@/components/ui/underwater-dashboard` (soit `component.tsx`).
