/**
 * @fileoverview Contrôleur gérant l'accès au catalogue de produits de ShoeStyle.
 * Permet la récupération globale, le filtrage multicritère et l'affichage détaillé.
 * @module controllers/productController
 */

const db = require('../config/db');

/**
 * Récupère la liste des produits avec support optionnel de filtres.
 * @async
 * @function getAllProducts
 * @param {Object} req - Objet de requête Express. Supporte req.query.category et req.query.size.
 * @param {Object} res - Objet de réponse Express.
 * @returns {Promise<void>} Renvoie un tableau d'objets produits (JSON).
 */
exports.getAllProducts = async (req, res) => {
    try {
        // --- ÉTAPE 1 : RÉCUPÉRATION DES PARAMÈTRES ---
        const { category, size } = req.query;
        let query = 'SELECT * FROM produit';
        let params = [];

        // --- ÉTAPE 2 : CONSTRUCTION DYNAMIQUE DE LA REQUÊTE ---
        // Cette logique permet d'ajouter des clauses WHERE uniquement si nécessaire.
        if (category || size) {
            query += ' WHERE';
            
            if (category) { 
                query += ' categorie = ?'; 
                params.push(category); 
            }
            
            // Gestion de la liaison AND si les deux filtres sont présents
            if (category && size) query += ' AND';
            
            if (size) { 
                query += ' taille = ?'; 
                params.push(size); 
            }
        }

        // --- ÉTAPE 3 : EXÉCUTION SÉCURISÉE ---
        // L'utilisation du tableau params empêche les injections SQL.
        const [products] = await db.query(query, params);
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Récupère les informations détaillées d'un produit spécifique par son ID.
 * @async
 * @function getProductById
 * @param {Object} req - Objet de requête Express (params.id requis).
 * @param {Object} res - Objet de réponse Express.
 * @returns {Promise<void>} Renvoie l'objet produit ou un message d'erreur 404.
 */
exports.getProductById = async (req, res) => {
    try {
        const [product] = await db.query('SELECT * FROM produit WHERE id_produit = ?', [req.params.id]);
        
        // --- GESTION D'ERREUR : PRODUIT INEXISTANT ---
        if (product.length === 0) {
            return res.status(404).json({ message: "Produit non trouvé" });
        }
        
        // On renvoie uniquement l'objet (index 0) et non le tableau complet.
        res.json(product[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};