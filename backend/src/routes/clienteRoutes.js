const express = require('express');
const router = express.Router();
const {
    obtenerClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} = require('../controllers/clienteController');
const { verificarToken } = require('../middlewares/authMiddleware');

router.get('/', verificarToken, obtenerClientes);
router.post('/', verificarToken, crearCliente);
router.put('/:id', verificarToken, actualizarCliente);
router.delete('/:id', verificarToken, eliminarCliente);

module.exports = router;