const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Vérifie bien que les noms après "authController." 
// correspondent EXACTEMENT aux noms dans ton fichier controller
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;