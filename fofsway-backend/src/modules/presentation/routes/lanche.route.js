const express = require('express');
const router = express.Router();

const { listarLanches, buscarLanche } = require('../controllers/lanche.controller');

router.get('/', listarLanches);
router.get('/:id', buscarLanche);

module.exports = router;