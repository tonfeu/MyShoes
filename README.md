# 👟 MyShoes : Écosystème E-commerce Full-Stack
> 

![Status](https://img.shields.io/badge/Status-En%20Développement-orange)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![Architecture](https://img.shields.io/badge/Architecture-MVC-green)

## 📖 Présentation du Projet
**MyShoes** est une plateforme de vente en ligne spécialisée dans les sneakers. Ce projet simule un environnement de production réel, intégrant une gestion de catalogue complexe (80+ références), une interface utilisateur haute-fidélité inspirée des standards UI/UX actuels, et une logique métier asynchrone.

L'objectif est de démontrer une maîtrise complète du cycle de développement : de la modélisation de la base de données relationnelle à la création d'une interface React réactive et moderne.

---

## 🏗️ Stack Technique & Architecture

### Frontend (User Interface)
* **Framework** : **React.js v18** (Utilisation des Hooks : `useState`, `useEffect`).
* **Styling** : **Bootstrap 5** pour le layout responsive et **CSS3 Custom** pour l'identité visuelle épurée (Style minimaliste).
* **Communication** : **Axios** pour la consommation de l'API REST.
* **Iconographie** : **React-Icons** pour une navigation intuitive.

### Backend (Serveur & API)
* **Runtime** : **Node.js**.
* **Framework** : **Express.js** structuré selon le design pattern **MVC** (Model-View-Controller).
* **Sécurité** : Gestion des **CORS** et requêtes SQL préparées pour prévenir les injections.

### Base de Données (Persistance)
* **Système** : **MySQL 8.0**.
* **Modélisation** : Schéma relationnel optimisé pour le filtrage dynamique et la gestion des stocks.

---

## 📊 Modélisation de la Base de Données

La table `produit` a été conçue pour la performance et l'affichage par sections dynamiques.

| Colonne | Type | Description |
| :--- | :--- | :--- |
| `id_produit` | INT (PK) | Identifiant unique auto-incrémenté. |
| `nom_produit` | VARCHAR(255) | Nom commercial de la chaussure. |
| `description` | TEXT | Détails techniques et marketing. |
| `prix` | DECIMAL(10,2) | Valeur monétaire précise. |
| `taille` | INT | Pointure européenne. |
| `categorie` | ENUM | Segmentation : Hommes, Femmes, Enfants. |
| `stock` | INT | Quantité réelle pour la gestion des Ventes Flash. |
| `image_url` | VARCHAR(500) | Asset visuel avec gestion de fallback dynamique. |

---

## 🌟 Fonctionnalités Implémentées

### 1. Système de "Zoning" Intelligent
Le backend segmente les données pour optimiser le rendu de la page d'accueil en français :
* **Hero Section** : Mise en avant dynamique des promotions actuelles (-50%).
* **Ventes Flash** : Filtrage automatique des produits en stock limité avec indicateurs d'urgence.
* **Catalogue dynamique** : Affichage de 80 produits avec images thématiques via l'API LoremFlickr.

### 2. UI/UX "Mobile-First"
* **Design Minimaliste** : Cartes produits avec arrondis de 25px et fonds neutres (`#F8F9FA`) pour un aspect premium.
* **Expérience Utilisateur** : Boutons d'action contextuels (hover effect) et navigation fluide.

---

## 🚀 Installation et Configuration

### 1. Prérequis
* Node.js & npm.
* Serveur MySQL local (XAMPP, WAMP ou MySQL Workbench).

### 2. Base de données
Importez le script SQL fourni pour créer la structure et insérer le catalogue complet des 80 produits.

### 3. Lancement
```bash
# Lancer le Backend
cd backend
npm install
npm start

# Lancer le Frontend (dans un terminal séparé)
cd frontend
npm install
npm start