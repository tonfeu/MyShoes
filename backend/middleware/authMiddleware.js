const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: "Accès refusé. Token manquant." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'votre_cle_secrete_ici');
        // On stocke les infos décodées dans req.user (contient id et email)
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: "Session expirée ou token invalide." });
    }
};