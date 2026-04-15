const express = require('express');
const router = express.Router();
const db = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');

// Cette route permet d'enregistrer une commande en base de données
router.post('/', authMiddleware, async (req, res) => {
    const { total } = req.body;
    
    // req.user.id vient du token JWT décrypté par le middleware
    const id_utilisateur = req.user.id; 

    try {
        // 1. Insertion dans la table commande
        // Assure-toi que les noms de colonnes correspondent à ta base MySQL
        const [result] = await db.query(
            'INSERT INTO commande (id_utilisateur, total, statut) VALUES (?, ?, ?)',
            [id_utilisateur, total, 'Payée']
        );

        res.status(201).json({ 
            message: "Commande MyShoes enregistrée !", 
            orderId: result.insertId 
        });

    } catch (error) {
        console.error("Erreur commande:", error);
        res.status(500).json({ message: "Erreur lors de la validation de l'achat" });
    }
});

// Optionnel : Route pour récupérer l'historique d'un utilisateur
router.get('/my-orders', authMiddleware, async (req, res) => {
    try {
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