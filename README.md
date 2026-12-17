# NovaShop — TP React & Redux

## Installation
1. Installer Node.js (version LTS).
2. Ouvrir ce dossier dans VS Code ou un terminal.
3. Exécuter :
   ```bash
   npm install
   npm run dev
   ```
4. Ouvrir l'adresse locale indiquée par Vite (souvent http://localhost:5173).

## Fonctionnalités réalisées
- Accueil avec bannière, présentation et sélection de produits.
- Boutique avec cartes, ajout au panier/favoris, filtres marque/catégorie et tri par prix.
- Détail produit : description, prix, stock, tags, SKU, avis et quantité.
- Favoris avec suppression et état vide.
- Panier : modification quantité, suppression, total, formulaire client et validation.
- Historique des commandes et page détail de commande.
- React Router DOM pour les routes.
- Redux Toolkit pour le store global.
- Middleware Logger personnalisé : action, payload, état avant/après.
- Redux Thunk via createAsyncThunk pour l'API https://dummyjson.com/products.

## Remarques
- Les données du panier, favoris et commandes sont conservées dans le store pendant la session. Un rechargement de page réinitialise ces données.
- La commande est une simulation locale : aucun paiement ni envoi réel de commande n'est effectué.
- Les prix de l'API DummyJSON sont affichés en dollars ($).
