const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Route pour récupérer tous les produits (avec filtres optionnels)
router.get('/', productController.getAllProducts);

// Route pour récupérer un produit par son ID
// Le ":id" est crucial pour récupérer l'ID dynamique envoyé par Axios
router.get('/:id', productController.getProductById);
// routes/productRoutes.js (Exemple logique)

// Route principale pour la page d'accueil
router.get('/home-zoning', async (req, res) => {
  try {
    // 1. Récupérer les 3 produits "phares" pour le grand slider
    const [sliderProducts] = await db.query('SELECT * FROM produit LIMIT 3');

    // 2. Récupérer 4 produits "Flash Sale" (ceux avec le moins de stock)
    const [flashSaleProducts] = await db.query('SELECT * FROM produit WHERE stock < 10 LIMIT 4');

    // 3. Récupérer tout le reste du catalogue (les 80 produits)
    const [allProducts] = await db.query('SELECT * FROM produit');

    // On envoie un objet structuré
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