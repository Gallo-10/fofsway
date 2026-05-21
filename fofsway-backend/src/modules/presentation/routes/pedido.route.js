const express = require('express');
const router = express.Router();

const { listarPedidos, enviarPedido } = require('../controllers/pedido.controller');

router.get('/', listarPedidos);
router.put('/', enviarPedido);

module.exports = router;