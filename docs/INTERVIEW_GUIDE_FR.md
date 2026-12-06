# OpticGlass — Guide d'entretien (pour moi)

À relire avant un entretien. Je dois pouvoir expliquer chaque point avec mes mots ; les fichiers cités permettent de vérifier dans le code.

## Qui a fait quoi

| Période | Travail | Comment |
|---|---|---|
| Formation HackerU | Boutique complète : catalogue, fiches produit, panier, favoris, comptes, commandes, administration | Écrite par moi |
| Déc. 2026 | Chargement du catalogue sur une base neuve, photos réparées, liens directs qui répondent 200, redéploiement gratuit sur Render | Avec un assistant IA (Claude), relu par moi |

## Présentation en 30 secondes

« OpticGlass est une boutique en ligne de lunettes haut de gamme : un catalogue de 70 produits avec marques, couleurs et filtres, des fiches produit, un panier, des favoris, des comptes, des commandes et un espace d'administration. React et Tailwind côté interface, Express et MongoDB côté serveur. Les produits forment un catalogue de démonstration : il n'y a pas de vrai paiement. »

## Présentation en 2 minutes

Ajouter :
- **Le parcours d'achat** : catalogue → fiche produit → choix de la couleur et de la quantité → panier → total → commande simulée.
- **Le panier** : gardé dans le navigateur (`localStorage`, clé `cart`, voir `frontend/src/pages/GlassDetailPage.jsx`), donc il marche même sans compte.
- **Ce que j'ai corrigé en 2026** : sur une base neuve, le catalogue ne se chargeait jamais ; 35 produits pointaient vers des photos absentes ; les liens directs comme `/glasses/…` renvoyaient 404 sur un site statique.
- **Sécurité** : les anciens scripts de « seed » créaient des administrateurs avec des mots de passe publiés. Je les ai remplacés par un chargeur qui ne crée que le catalogue (`backend/utils/ensureCatalog.js`).

## Présentation technique en 5 minutes

1. **Démo** : accueil → collection → fiche produit → couleur → ajouter au panier → panier avec total.
2. **Frontend** : React 18 + Vite + Tailwind. Pages dans `frontend/src/pages/` (GlassesPage, GlassDetailPage, CartPage…), routes dans `frontend/src/app/`.
3. **Backend** : Express en modules ES. Une route par domaine (`backend/routes/products.routes.js`, `orders.routes.js`, `auth.routes.js`…), la logique dans `backend/controllers/`.
4. **Base de données** : MongoDB Atlas (gratuit), modèles Mongoose dans `backend/models/` (Product, Order, User, Cart…). Au démarrage, `server.js` se connecte puis appelle `ensureCatalog()`.
5. **Déploiement** : Render. Le frontend est un site statique ; `frontend/scripts/spa-routes.mjs` crée une page par route pour que les liens directs répondent 200.

## Points clés

- **Authentification** : JWT généré par `backend/utils/generateToken.js`, vérifié dans `backend/middlewares/authMiddleware.js` ; `isAdmin.js` protège l'administration ; mots de passe hachés dans `models/User.js`.
- **Erreurs** : un middleware central (`backend/middlewares/errorMiddleware.js`) renvoie des erreurs JSON cohérentes ; validation des entrées dans `validateMiddleware.js`.
- **Protection des données** : aucun mot de passe dans le code ; l'URL de la base est une variable d'environnement sur Render.
- **Tests** : Jest côté API (`npm test` dans `backend/`), Playwright configuré côté interface.

## Ce que j'ai appris

- Construire un e-commerce complet : catalogue, panier, commandes, rôles.
- Qu'un projet doit fonctionner sur une base vide, pas seulement sur ma machine.
- Ne jamais livrer des scripts qui créent des comptes avec des mots de passe connus.

## Difficultés

- Les identifiants des produits étaient fixés à la main et entraient en conflit : MongoDB attribue maintenant les identifiants.
- Des photos manquantes : les chemins ont été synchronisés et chaque produit a maintenant une image.

## Ce que je pourrais améliorer

Une refonte visuelle plus éditoriale, une vraie galerie avec zoom, un paiement en mode test (Stripe) et des tests de bout en bout du parcours d'achat.

## Questions probables

**Les produits sont-ils réels ?** C'est un catalogue de démonstration. Je ne le présente pas comme une vraie boutique.

**Pourquoi le panier est-il dans le navigateur ?** Pour qu'un visiteur puisse remplir son panier sans créer de compte ; la commande, elle, passe par l'API.

**Comment protèges-tu l'administration ?** Deux middlewares : le JWT doit être valide, puis l'utilisateur doit avoir le rôle administrateur.

**Qu'est-ce que tu as fait toi ?** Toute l'application pendant ma formation. Les correctifs de 2026 ont été faits avec un assistant IA ; je les ai relus et vérifiés en ligne.
