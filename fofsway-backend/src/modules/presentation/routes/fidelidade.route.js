const express = require('express');
const router = express.Router();
const { obterFidelidade } = require('../controllers/fidelidade.controller');

router.get('/fidelidade', obterFidelidade);

module.exports = router;
