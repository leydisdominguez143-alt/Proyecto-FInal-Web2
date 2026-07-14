const express = require('express');
const router = express.Router();
const { obtenerReportes } = require('../controllers/reporteController');
const { verificarToken } = require('../middlewares/authMiddleware');

router.get('/', verificarToken, obtenerReportes);

module.exports = router;