const db = require('../config/db');

exports.getAllProducts = async (req, res) => {
    try {
        // Logique de filtrage par catégorie/taille si passée en query string
        const { category, size } = req.query;
        let query = 'SELECT * FROM produit';
        let params = [];

        if (category || size) {
            query += ' WHERE';
            if (category) { query += ' categorie = ?'; params.push(category); }
            if (category && size) query += ' AND';
            if (size) { query += ' taille = ?'; params.push(size); }
        }

        const [products] = await db.query(query, params);
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const [product] = await db.query('SELECT * FROM produit WHERE id_produit = ?', [req.params.id]);
        if (product.length === 0) return res.status(404).json({ message: "Produit non trouvé" });
        res.json(product[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};