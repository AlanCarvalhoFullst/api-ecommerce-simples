// vamos criar as logicas para cada uma das rotas.

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth'); 

// nossa primeira logica de rota é para criar um novo produto. // deixamos PROTEGIDA com o metodo auth.
router.post('/products', auth, async (req, res) => {
    try {
        const product = new Product({
            ...req.body,
            owner: req.user._id // adiciona o id do usuario autenticado
        });
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
});

// nossa segunda logica de rota é para Listar os produtos criados. // PUBLICO
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar produtos.' });
  }
});
// nossa terceira logica de rota é para atualizar qualquer produto por ID. 
router.put('/products/:id', auth, async (req, res) => {
     try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id }, // Busca por ID e dono
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
// quarta logica de rota é para deletar um produto por ID.

router.delete('/products/:id', auth, async (req, res) => {
    try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }
    res.status(200).json({ message: 'Produto removido com sucesso.' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar o produto.' });
  }
});

module.exports = router;