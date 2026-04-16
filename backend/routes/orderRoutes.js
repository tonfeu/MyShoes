/**
 * @fileoverview Définition des routes API pour la gestion des commandes.
 * Centralise la création d'achats et la consultation de l'historique utilisateur.
 * @module routes/orderRoutes
 */

const express = require('express');
const router = express.Router();
const db = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * @route   POST /api/orders
 * @desc    Enregistre une nouvelle commande dans la base de données MyShoes.
 * @access  Privé (nécessite un Token JWT valide)
 * @param   {number} req.body.total - Montant total de la transaction.
 * @returns {Object} JSON contenant le message de succès et l'ID de la commande.
 */
router.post('/', authMiddleware, async (req, res) => {
    const { total } = req.body;
    
    // Extraction sécurisée de l'ID utilisateur via le middleware d'authentification
    const id_utilisateur = req.user.id; 

    try {
        // --- ÉTAPE 1 : PERSISTANCE DE LA COMMANDE ---
        // On insère la commande avec un statut par défaut "Payée"
        const [result] = await db.query(
            'INSERT INTO commande (id_utilisateur, total, statut) VALUES (?, ?, ?)',
            [id_utilisateur, total, 'Payée']
        );

        // --- ÉTAPE 2 : RÉPONSE CLIENT ---
        // result.insertId contient l'ID auto-incrémenté généré par MySQL
        res.status(201).json({ 
            message: "Commande MyShoes enregistrée !", 
            orderId: result.insertId 
        });

    } catch (error) {
        // Log côté serveur pour le débogage technique
        console.error("Erreur commande:", error);
        res.status(500).json({ message: "Erreur lors de la validation de l'achat" });
    }
});

/**
 * @route   GET /api/orders/my-orders
 * @desc    Récupère l'historique complet des commandes de l'utilisateur connecté.
 * @access  Privé (nécessite un Token JWT valide)
 * @returns {Array} Liste des commandes triées de la plus récente à la plus ancienne.
 */
router.get('/my-orders', authMiddleware, async (req, res) => {
    try {
        // --- FILTRAGE PAR UTILISATEUR ---
        const [orders] = await db.query(
            'SELECT * FROM commande WHERE id_utilisateur = ? ORDER BY date_commande DESC',
            [req.user.id]
        );
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;