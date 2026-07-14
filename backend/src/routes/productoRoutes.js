const express = require('express');
const router = express.Router();
const {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    obtenerProductoPorId
} = require('../controllers/productoController');
const { verificarToken, esAdmin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/upload'); 

router.get('/', obtenerProductos);
router.get('/:id', obtenerProductoPorId);

router.post('/', verificarToken, esAdmin, upload.single('imagen'), crearProducto);       // 👈 agregado
router.put('/:id', verificarToken, esAdmin, upload.single('imagen'), actualizarProducto); // 👈 agregado
router.delete('/:id', verificarToken, esAdmin, eliminarProducto);

module.exports = router;