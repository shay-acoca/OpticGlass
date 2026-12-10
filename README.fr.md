# OpticGlass

[English](README.md) · **Français** · [עברית](README.he.md)

[![CI](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml) [![CodeQL](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml)

Une boutique en ligne de démonstration pour des lunettes haut de gamme : vrai catalogue, panier, commandes, comptes et tableau de bord administrateur.

<a href="https://opticglass-web.onrender.com"><img src="docs/screenshot.jpg" alt="Page d'accueil d'OpticGlass avec la collection de printemps" width="100%"></a>

**[Démo en ligne → opticglass-web.onrender.com](https://opticglass-web.onrender.com)** · site statique, toujours en ligne

## Présentation

Beaucoup de démos de boutique s'arrêtent à une grille de produits. Dans OpticGlass, les parties difficiles sont réelles : les filtres viennent des données, le serveur calcule chaque prix, le stock est vérifié au moment de la commande, et un administrateur gère les commandes et les messages. Aucun paiement réel n'est encaissé.

## Fonctionnalités principales

- **Catalogue** de 29 montures de vraies marques, avec des photos sous licence libre et créditées.
- **Filtres** : optique ou solaire, forme, genre, matière, couleur, marque, prix, recherche et tri. Ils restent dans l'URL, donc une page filtrée peut être partagée. Sur téléphone, ils s'ouvrent dans un panneau en bas de l'écran.
- **Panier et commande de démo** : codes promo, livraison offerte au-delà d'un montant, stock vérifié par le serveur.
- **Comptes** avec JWT : favoris, historique, annulation, export des données.
- **Tableau de bord admin** : produits, commandes, utilisateurs et messages de contact.
- **Through the Lens** : une page animée au scroll et un studio qui compare 9 teintes de verres dans 6 décors. C'est une simulation visuelle, pas des données optiques.

## Technologies

<p><img src="https://skillicons.dev/icons?i=js,react,vite,tailwind,nodejs,express,mongodb,githubactions" alt="JavaScript, React, Vite, Tailwind CSS, Node.js, Express, MongoDB, GitHub Actions" height="40"></p>

| Partie | Technologies |
| --- | --- |
| Front-end | React 18, Vite, React Router 7, Tailwind CSS, Framer Motion, Axios |
| API | Node.js, Express, Mongoose, JWT, bcrypt, Joi, Helmet, express-rate-limit |
| Base de données | MongoDB |
| Tests et hébergement | Test runner de Node, Playwright, GitHub Actions, Render (site statique + service web) |

## Fonctionnement

1. **Navigation.** `useCatalog` charge les produits depuis l'API, avec une copie intégrée au site en secours. Il lit les filtres dans l'URL et les applique avec `applyFilters` (`features/catalog`).
2. **Panier.** Le panier affiche un total calculé par `pricing.js`. Le même fichier existe côté front et côté back, et la CI vérifie que les deux copies sont identiques.
3. **Commande.** `POST /api/orders` arrive dans `createOrder`, qui appelle `placeOrder` (`backend/utils/placeOrder.js`). L'API ignore les prix envoyés par le navigateur. Elle recharge chaque produit depuis MongoDB et réserve le stock avec une mise à jour qui ne réussit que s'il en reste assez. Ensuite `priceOrder` calcule les totaux et la commande est enregistrée. En cas d'échec, le stock réservé est rendu.
4. **Après la commande.** Le client la voit dans son historique et peut l'annuler (`PATCH /api/orders/:id/cancel`), ce qui remet le stock. L'administrateur la voit dans son tableau de bord.

## Architecture

```
frontend/src/
├── app/          routeur et providers
├── pages/        un composant par route
├── features/     catalog, collection, lens, products
├── widgets/      panier, chat, sections d'accueil, mise en page
└── shared/       client API, données, calcul des prix, composants d'interface
backend/
├── routes/       auth, products, brands, cart, orders, favorites, contact, admin
├── controllers/  traitement des requêtes
├── middlewares/  vérification JWT, droits admin, validation, erreurs
├── models/       schémas Mongoose
└── utils/        calcul des prix, passage de commande, synchronisation du catalogue
scripts/catalogue.mjs   la définition du catalogue
```

Au démarrage, l'API synchronise la base avec le catalogue généré par `node scripts/build-catalogue.mjs`.

## Lancer le projet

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
cd backend && npm run test:unit    # 4 tests sur le calcul des prix
cd backend && npm run test:int     # 9 tests de commande sur une vraie base MongoDB
cd frontend && npm test            # tests de bout en bout Playwright
```

La CI lance les 13 tests de l'API à chaque push, construit le site, vérifie que les fichiers du catalogue et les deux fichiers de prix sont identiques, et lance CodeQL. Les tests Playwright se lancent en local ; ils ne font pas encore partie de la CI.

## État du projet

**Boutique de démonstration fonctionnelle, en ligne.** C'est l'un de mes premiers projets full stack. Les versions suivantes (catalogue, sécurité, tests) ont été réalisées avec l'aide d'assistants de code IA ; je relis, je teste et je déploie chaque changement.

Limites connues : les paiements sont simulés, les teintes de verres sont uniquement visuelles, et le serveur gratuit de l'API se met en veille.

## Démo en ligne

- Boutique : **https://opticglass-web.onrender.com** (site statique, toujours disponible)
- API : https://opticglass.onrender.com/api/products (le premier appel peut prendre jusqu'à une minute)

© Shay Acoca. Les crédits photo sont indiqués dans l'application.
