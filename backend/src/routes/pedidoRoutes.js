const express = require('express');
const router = express.Router();
const { crearPedido } = require('../controllers/pedidoController');

// Pública: el cliente de la tienda no necesita login para comprar
router.post('/', crearPedido);

module.exports = router;