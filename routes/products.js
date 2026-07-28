const express = require('express');
const router = express.Router();

// Mock products (pour l'instant)
const products = [
  {
    id: 1,
    name: 'Formation Vinted €20',
    price: 2000, // en centimes pour Stripe
    type: 'digital',
    description: 'Apprenez à vendre sur Vinted'
  }
];

// GET tous les produits
router.get('/', (req, res) => {
  res.json(products);
});

// GET un produit par ID
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Produit non trouvé' });
  res.json(product);
});

// POST créer un produit
router.post('/', (req, res) => {
  const { name, price, type, description } = req.body;
  const product = {
    id: products.length + 1,
    name,
    price,
    type,
    description
  };
  products.push(product);
  res.status(201).json(product);
});

module.exports = router;