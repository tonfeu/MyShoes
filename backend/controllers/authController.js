/**
 * @fileoverview Contrôleur gérant l'authentification des utilisateurs.
 * Implémente l'inscription (Register) et la connexion (Login) sécurisées.
 * @module controllers/authController
 */

const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * Enregistre un nouvel utilisateur dans la base de données.
 * @async
 * @function register
 * @param {Object} req - Objet de requête Express (body: nom, prenom, email, mot_de_passe).
 * @param {Object} res - Objet de réponse Express.
 * @returns {Promise<void>} Retourne un message de succès (201) ou une erreur (400/500).
 */
exports.register = async (req, res) => {
    const { nom, prenom, email, mot_de_passe } = req.body;

    try {
        // --- ÉTAPE 1 : VÉRIFICATION D'EXISTENCE ---
        // On évite les doublons d'emails pour garantir l'unicité des comptes.
        const [existingUser] = await db.query('SELECT * FROM utilisateur WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({ message: "Cet email est déjà utilisé" });
        }

        // --- ÉTAPE 2 : SÉCURISATION DU MOT DE PASSE ---
        // Le hachage est irréversible (protection en cas de fuite de la BDD).
        const salt = await bcrypt.genSalt(10);
        const hashedPwd = await bcrypt.hash(mot_de_passe, salt);

        // --- ÉTAPE 3 : PERSISTANCE ---
        await db.query(
            'INSERT INTO utilisateur (nom, prenom, email, mot_de_passe) VALUES (?, ?, ?, ?)',
            [nom, prenom, email, hashedPwd]
        );

        res.status(201).json({ message: "Utilisateur créé avec succès !" });
    } catch (error) {
        console.error("Erreur register:", error);
        res.status(500).json({ error: error.message });
    }
};

/**
 * Authentifie un utilisateur et génère un Token JWT.
 * @async
 * @function login
 * @param {Object} req - Objet de requête Express (body: email, mot_de_passe).
 * @param {Object} res - Objet de réponse Express.
 * @returns {Promise<void>} Retourne le Token JWT et les infos utilisateur ou une erreur (401/500).
 */
exports.login = async (req, res) => {
    const { email, mot_de_passe } = req.body;

    try {
        // --- ÉTAPE 1 : RECHERCHE UTILISATEUR ---
        const [users] = await db.query('SELECT * FROM utilisateur WHERE email = ?', [email]);
        
        if (users.length === 0) {
            // Message générique pour ne pas aider un attaquant sur l'existence d'un compte.
            return res.status(401).json({ message: "Email ou mot de passe incorrect" });
        }

        const user = users[0];

        // --- ÉTAPE 2 : VÉRIFICATION DU MOT DE PASSE ---
        // Comparaison entre le texte clair envoyé et le hash stocké en BDD.
        const isMatch = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
        
        if (!isMatch) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect" });
        }

        // --- ÉTAPE 3 : GÉNÉRATION DU TOKEN ---
        // Création d'une signature sécurisée valable 24h.
        const token = jwt.sign(
            { id: user.id_utilisateur, email: user.email },
            process.env.JWT_SECRET || 'votre_cle_secrete_ici',
            { expiresIn: '24h' }
        );

        // --- ÉTAPE 4 : RÉPONSE ---
        // On ne renvoie jamais le mot de passe (même haché) au client.
        res.json({
            token,
            user: { 
                id: user.id_utilisateur, 
                nom: user.nom, 
                prenom: user.prenom, 
                email: user.email 
            }
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};