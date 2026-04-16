/**
 * @fileoverview Définition des routes API pour le catalogue MyShoes.
 * Gère l'accès aux produits, les détails individuels et la structure de la page d'accueil.
 * @module routes/productRoutes
 */

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const db = require('../config/db'); // Nécessaire pour la route de zoning personnalisée

/**
 * @route   GET /api/products
 * @desc    Récupère tous les produits avec support des filtres (catégorie, taille).
 * @access  Public
 */
router.get('/', productController.getAllProducts);

/**
 * @route   GET /api/products/:id
 * @desc    Récupère un produit spécifique par son identifiant unique.
 * @access  Public
 * @note    Le paramètre :id est transmis au contrôleur via req.params.id.
 */
router.get('/:id', productController.getProductById);

/**
 * @route   GET /api/products/home-zoning
 * @desc    Endpoint stratégique structurant les données pour la page d'accueil.
 * @access  Public
 * @returns {Object} JSON contenant les segments : slider, flashSale et catalog.
 */
router.get('/home-zoning', async (req, res) => {
    try {
        // --- ÉTAPE 1 : PRODUITS PHARES (SLIDER) ---
        // Sélection des 3 premiers produits pour la bannière principale Hero.
        const [sliderProducts] = await db.query('SELECT * FROM produit LIMIT 3');

        // --- ÉTAPE 2 : VENTES FLASH ---
        // Sélection des produits avec un stock critique (< 10) pour créer l'urgence d'achat.
        const [flashSaleProducts] = await db.query(
            'SELECT * FROM produit WHERE stock < 10 LIMIT 4'
        );

        // --- ÉTAPE 3 : CATALOGUE GLOBAL ---
        // Récupération de l'ensemble des références pour la grille principale.
        const [allProducts] = await db.query('SELECT * FROM produit');

        // --- ÉTAPE 4 : ENVOI STRUCTURÉ ---
        // On renvoie un objet composite pour limiter le nombre d'appels API du Frontend.
        res.json({
            slider: sliderProducts,
            flashSale: flashSaleProducts,
            catalog: allProducts
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;