# OpticGlass

[English](README.md) · **Français** · [עברית](README.he.md)

[![CI](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml) [![CodeQL](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml)

Un site e-commerce de démonstration pour des lunettes haut de gamme : catalogue, panier, commandes, comptes et tableau de bord d'administration.

**Démo en ligne :** https://opticglass-web.onrender.com (site statique, toujours disponible)
**API :** https://opticglass.onrender.com/api/products (serveur gratuit : le premier appel peut prendre jusqu'à une minute)

## Pourquoi ce projet

Je voulais une boutique où les parties difficiles sont réelles : des filtres construits à partir des données, des prix calculés sur le serveur, un stock vérifié au moment de la commande, et un administrateur qui peut vraiment gérer les commandes.

## Fonctionnalités principales

- **Catalogue** de 29 montures de vraies marques, montrées avec des photos sous licence libre et créditées. Filtres : optique ou solaire, forme, genre, matière, couleur, marque, prix, recherche et tri. Les filtres restent dans l'URL.
- **Panier et paiement de démonstration** : l'API calcule le prix de chaque commande à partir de la base, vérifie le stock de façon atomique et applique les codes promo. Aucun vrai paiement.
- **Comptes** (JWT), favoris, historique des commandes avec annulation, export des données.
- **Tableau de bord d'administration** : produits, commandes, utilisateurs et messages de contact.
- **Through the Lens** : un parcours 3D au scroll, et un studio pour comparer 9 teintes de verres dans 6 décors. C'est une simulation esthétique, pas une fiche technique de verres.
- Responsive jusqu'à 320 px. Sur téléphone, les filtres s'ouvrent dans un panneau en bas de l'écran.

## Technologies

React 18, Vite, React Router 7, Tailwind CSS, Framer Motion · Node.js, Express, MongoDB (Mongoose), JWT, bcrypt · Playwright, Jest · GitHub Actions · Render (site statique + service web).

## Fonctionnement

- `frontend/` : l'application React monopage. `npm run build` écrit aussi une page par route, pour que les liens directs marchent sur un hébergement statique.
- `backend/` : l'API Express. `backend/utils/pricing.js` calcule les prix et est partagé avec le front, pour que les totaux soient toujours identiques.
- `scripts/catalogue.mjs` : la définition du catalogue. `node scripts/build-catalogue.mjs` le régénère, et l'API synchronise la base au démarrage.

## Lancer en local

```bash
cd backend && npm ci
cp .env.example .env        # MONGO_URI (ou MONGODB_URI), JWT_SECRET
npm start                   # http://localhost:3005

cd ../frontend && npm ci
echo "VITE_API_URL=http://localhost:3005/api" > .env
npm run dev                 # http://localhost:3006
```

## Tests

```bash
cd backend && npm run test:unit && npm run test:int    # les tests d'intégration demandent MongoDB ; la CI en lance un
cd frontend && npm test                                # Playwright
```

## Sécurité

Les mots de passe sont hachés avec bcrypt. L'API limite le nombre de requêtes et retire le HTML et les opérateurs MongoDB des données reçues. Le prix d'une commande ne vient jamais du navigateur. CORS est limité au site. CodeQL tourne à chaque push.

## Limites connues

- Les paiements sont simulés.
- Les teintes de « Through the Lens » sont visuelles, pas des données optiques.
- Le serveur gratuit de l'API se met en veille quand personne ne l'utilise.

## Ma façon de travailler

OpticGlass a été l'un de mes premiers projets full stack. Des assistants de code IA (Claude) ont aidé pour les versions récentes (catalogue, sécurité, tests). Je relis, je teste et je déploie chaque changement.

© Shay Acoca. Les crédits photo sont indiqués dans l'application.
