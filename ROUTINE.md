# Procédure quotidienne : récupération 21st.dev pour dashboards

Exécutée chaque jour à 8h (heure du Maroc) par une tâche planifiée Claude Code.

## Objectif

Enrichir une bibliothèque **visuellement riche** pour des dashboards de :

1. **KPIs de téléphonie / centre d'appels** : qualité de service (QS), taux d'abandon, temps d'attente, occupation, productivité, disponibilité des agents, volumes d'appels
2. **Rentabilité financière et chiffre d'affaires** : CA, marge, coûts, objectifs, répartition par client ou activité

Chaque jour, on fait **2 récupérations de code** (quota gratuit) et on ajoute **1 template gratuit** (lien seulement, sans quota).

## 1. Programme du jour : alternance

On regarde le **jour du mois** (date à l'heure du Maroc) :

- **Jour pair : 2 DASHBOARDS COMPLETS.** Il s'agit de pages entières : layout + navigation + plusieurs KPIs, graphiques et tableaux assemblés. Une carte isolée ou un graphique seul ne compte pas.
  Exemples de requêtes : « analytics dashboard », « admin dashboard », « finance dashboard », « sales dashboard », « call center dashboard », « crm dashboard », « saas dashboard », « dark dashboard », « dashboard layout ».
- **Jour impair : 2 COMPOSANTS INDIVIDUELS**, choisis dans la **rotation ci-dessous**. On prend le premier rang pas encore couvert depuis le dernier tour complet, puis le suivant. On vérifie dans `index.json` via le champ `type`.
  1. Sidebar (rétractable, icônes animées, multi-niveaux, flottante)
  2. Navbar / barre du haut (recherche, notifications, profil, menus)
  3. Onglets animés / dock / menu animé / fil d'Ariane
  4. Carte KPI animée (compteur qui défile, glow, dégradé)
  5. Graphique animé (se dessine à l'apparition, interactions riches)
  6. Graphique spécialisé non encore présent (treemap, sankey, bullet chart, waterfall, timeline…)
  7. Widget temps réel / live (flux d'appels, statut des agents, ticker, notifications)

## 2. Exigences de style (obligatoires)

Tout ce qui est retenu doit respecter les **4 règles** suivantes :

- **Animé** : le résultat de `search` doit avoir un `videoUrl` **non nul**, ce qui signale une démo animée. La description ou le code doivent montrer des animations : framer-motion / `motion`, transitions, compteurs animés, effets au survol, graphiques qui se dessinent.
- **Coloré** : palettes multicolores, dégradés, accents vifs. **Refuser** les composants monochromes, en niveaux de gris ou « shadcn par défaut » sans couleur.
- **Variété des ambiances** : faire tourner ces ambiances, en prenant celle la moins représentée dans `index.json` (champ `style`) :
  - `colore` : couleurs vives, dégradés
  - `neon` : dark mode, néon, glow
  - `glass` : glassmorphism, flou, verre
- Écarter le marketing / landing page, ainsi que le rétro / 8-bit.

Pour chercher, on ajoute des mots de style aux requêtes : « animated », « gradient », « glow », « neon », « glassmorphism », « colorful », « motion ».

## 2 bis. Référence « Vitrea » (uniquement les jours d'ambiance `glass`)

Cette section **s'ajoute** aux §1, §2 et §3 sans en remplacer aucune règle. Elle ne s'applique **que** lorsque l'ambiance retenue au §2 est `glass`. Les jours `colore` ou `neon`, on l'ignore complètement, pour garder la variété de la bibliothèque.

Référence visuelle : dashboard « Vitrea » (publication d'apps iOS), dark glassmorphism.

- **Look** : fond noir / anthracite avec de grandes formes courbes et des bulles de verre flottantes (effet 3D, reflets) ; cartes en verre dépoli (fond translucide, flou d'arrière-plan, fine bordure claire, grands arrondis).
- **Navigation** : logo en pastille à gauche, barre d'onglets en pilule centrée avec onglet actif surligné, icônes notifications avec badge + avatar à droite, rail d'icônes vertical à gauche avec bouton « + » mis en avant.
- **En-tête** : grand titre de page + 3 KPIs avec icônes rondes ; chips de filtre avec icône colorée et compteur, chip sélectionnée en couleur.
- **Widgets** : graphique en aires à deux séries (pleine + pointillés) avec grosse valeur et variation en vert ; donut segmenté à bouts arrondis avec total au centre et légende en tableau (valeur + %) ; section cohortes avec export CSV.
- **Animations** : bulles flottantes, apparition des cartes en cascade, compteurs qui défilent, graphiques qui se dessinent, cartes qui se soulèvent au survol, onglet actif qui glisse.

Application selon le programme du jour (§1) :

- **Jour pair + `glass`** : parmi les candidats, classer en tête les dashboards complets les plus proches de Vitrea. Requêtes utiles : « glassmorphism dashboard », « glass analytics dashboard », « dark glass dashboard ».
- **Jour impair + `glass`** : garder le rang de rotation du jour (§1) et l'interpréter dans l'esprit Vitrea. Exemples : rang 2 → « glass pill navbar », rang 3 → « animated pill tabs », rang 5 → « glass area chart » ou « segmented donut chart ».
- La règle « Coloré » du §2 reste obligatoire : un glass gris sans accent de couleur est refusé.
- Le README du composant ajoute une ligne « Proximité Vitrea » (forte / moyenne / faible) avec une phrase d'explication.

## 3. Anti-redondance

- Écarter tout `id` déjà présent dans `index.json`.
- **Un `type` fonctionnel déjà présent 2 fois ou plus est interdit**. Par exemple `data-table` (déjà 4), `kpi-card` (déjà 3) et `date-picker` (déjà 2) sont bloqués. Seule exception : le style est radicalement différent de tous les exemplaires existants, et il faut le justifier dans le README.
- Les 2 récupérations du jour doivent avoir des `type` différents.
- Pas de sélecteurs de dates ni de filtres : il y en a assez.

## 4. Étapes

1. Lire `index.json` (`components` et `templates`) et déterminer le programme du jour (§1).
2. Faire 3 à 5 recherches `search` (`type: "component"`, `limit: 30`). En cas d'erreur « catalog search failed », réessayer jusqu'à 3 fois en espaçant, puis reformuler la requête.
3. Établir une **liste classée d'au moins 5 candidats** conformes aux §1, §2 et §3, **avant** toute récupération.
4. Appeler `get_usage` : si `freeRetrievalsRemaining` vaut 0, s'arrêter et le signaler.
5. Appeler `get_component` sur le 1er candidat, **un appel à la fois**. Si le résultat est `locked` ou `found = false`, ou si le code obtenu est en fait monochrome ou sans animation, passer au candidat suivant. Continuer jusqu'à avoir 2 composants ou un quota épuisé (`quota.remaining`).
6. Pour chaque composant, créer `components/AAAA-MM-JJ_<slug>/` avec :
   - `component.tsx` : le `componentCode` **à l'identique**
   - `demo.tsx` : le `demoCode` à l'identique
   - `README.md` en français, avec : nom, date, auteur et lien, id, catégorie, type, style, aperçu (`previewUrl`) **et vidéo (`videoUrl`)**, description, **animations présentes**, **palette de couleurs**, **« Pourquoi pour tes dashboards »** (usages concrets téléphonie et CA), dépendances npm, et fichiers locaux importés mais absents (`./xxx`), signalés comme manquants
7. Ajouter chaque composant dans `index.json` → `components`. Champs : `id`, `name`, `slug`, `author`, `date`, `folder`, `categories`, `type`, `style`, `url`, `videoUrl`.
   - `categories` : une ou plusieurs valeurs parmi `dashboard`, `navigation`, `kpi`, `charts`, `tables`, `live`, `filters`
   - `type` : type fonctionnel court, par exemple `dashboard`, `sidebar`, `navbar`, `tabs`, `dock`, `kpi-card`, `area-chart`, `treemap`, `live-feed`
   - `style` : `colore`, `neon` ou `glass`
8. **Template du jour** (sans quota) : `search` avec `type: "template"`, `free: true`, requêtes « dashboard », « admin dashboard », « analytics dashboard ». Choisir 1 template de dashboard gratuit absent de `index.json` → `templates` et l'ajouter : champs `id`, `name`, `author`, `date`, `url`, `previewUrl`, `description` (en français, une phrase sur son intérêt pour la téléphonie ou le CA). L'ajouter aussi dans le tableau « Templates gratuits » du `README.md`.
9. Ajouter une ligne par composant dans le tableau « Catalogue » du `README.md`, avec la colonne Style.
10. Faire un commit (`Ajout du AAAA-MM-JJ : <nom1>, <nom2> + template <nom>`) puis `git push origin main`.

## Règles

- Ne jamais modifier le code récupéré.
- Ne jamais committer de clé d'API.
- Aucune notification à envoyer.
- Si aucun candidat ne respecte le §2, ne **pas** se rabattre sur un composant sobre : récupérer moins de composants et noter la raison dans le message de commit.
