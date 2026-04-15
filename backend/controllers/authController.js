const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- FONCTION INSCRIPTION ---
exports.register = async (req, res) => {
    const { nom, prenom, email, mot_de_passe } = req.body;

    try {
        // Vérifier si l'utilisateur existe déjà
        const [existingUser] = await db.query('SELECT * FROM utilisateur WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({ message: "Cet email est déjà utilisé" });
        }

        // Hacher le mot de passe (IMPORTANT pour que le login fonctionne plus tard)
        const salt = await bcrypt.genSalt(10);
        const hashedPwd = await bcrypt.hash(mot_de_passe, salt);

        // Insérer en base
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

// --- FONCTION CONNEXION ---
exports.login = async (req, res) => {
    const { email, mot_de_passe } = req.body;

    try {
        const [users] = await db.query('SELECT * FROM utilisateur WHERE email = ?', [email]);
        
        if (users.length === 0) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect" });
        }

        const user = users[0];

        // Comparaison avec le mot de passe haché
        const isMatch = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
        
        if (!isMatch) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect" });
        }

        const token = jwt.sign(
            { id: user.id_utilisateur, email: user.email },
            process.env.JWT_SECRET || 'votre_cle_secrete_ici',
            { expiresIn: '24h' }
        );

        res.json({
            token,
            user: { id: user.id_utilisateur, nom: user.nom, prenom: user.prenom, email: user.email }
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};