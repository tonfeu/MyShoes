/**
 * @fileoverview Définition des routes API pour l'authentification.
 * Ce module centralise les endpoints liés à la création de compte et à la session.
 * @module routes/authRoutes
 */

const express = require('express');
/** * Instance du routeur Express pour définir des sous-ensembles de routes.
 * @type {express.Router}
 */
const router = express.Router();

/** * Importation du contrôleur d'authentification contenant la logique métier.
 */
const authController = require('../controllers/authController');

/**
 * @route   POST /api/auth/register
 * @desc    Inscription d'un nouvel utilisateur.
 * @access  Public
 * @control authController.register
 */
router.post('/register', authController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Authentification de l'utilisateur et récupération du Token.
 * @access  Public
 * @control authController.login
 */
router.post('/login', authController.login);

/**
 * Exportation du routeur pour être monté dans le serveur principal (app.js).
 */
module.exports = router;