const express = require('express');
const router = express.Router();

const {
  obterCarrinho,
  adicionarCarrinho,
  limparCarrinho
} = require('../controllers/carrinho.controller');

router.get('/', obterCarrinho);
router.post('/', adicionarCarrinho);
router.delete('/', limparCarrinho);

module.exports = router;