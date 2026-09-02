# Mon Goût — site restaurant

Prototype frontend complet pour le restaurant Mon Goût à Marcory, Abidjan.

## Architecture sans base de données
- Site statique déployable sur Vercel.
- Données éditoriales prévues dans `src/data/*.json`.
- Panier et favoris côté navigateur (`localStorage` à brancher/activer si besoin).
- Commande transmise à WhatsApp, sans base de données.
- Aucun backend requis pour la V1.

## Données à remplacer avant production
Les coordonnées, horaires, numéro WhatsApp, email, plats, prix et visuels présents dans la démo sont des contenus provisoires. Ils doivent être remplacés par les informations officielles du restaurant.

## Déploiement Vercel
Le prototype est volontairement statique : tu peux déployer le dossier directement comme projet Vercel. `index.html` constitue la version autonome de démonstration.

## Identité
Slogan de travail : « Le goût qui vous ressemble. »
Le logo est construit en SVG/CSS directement dans l'interface afin de rester sans dépendance graphique externe.
