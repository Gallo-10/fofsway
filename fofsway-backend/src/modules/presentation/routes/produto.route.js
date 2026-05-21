const express = require('express');
const router = express.Router();

const { listarProdutos, buscarProduto } = require('../controllers/produto.controller');

router.get('/', listarProdutos);
router.get('/:id', buscarProduto);

module.exports = router;