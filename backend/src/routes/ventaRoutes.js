const express = require('express');
const router = express.Router();
const { registrarVenta, obtenerDashboard, obtenerVentas } = require('../controllers/ventaController');
const { verificarToken } = require('../middlewares/authMiddleware');

router.get('/', verificarToken, obtenerVentas);
router.post('/', verificarToken, registrarVenta);
router.get('/dashboard', verificarToken, obtenerDashboard);

module.exports = router;