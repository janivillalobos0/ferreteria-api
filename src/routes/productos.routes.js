const { Router } = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/productos.controller');

const router = Router();

router.get('/', verificarToken, autorizarRoles('admin', 'vendedor'), ctrl.listarProductos);
router.get('/:id', verificarToken, autorizarRoles('admin', 'vendedor'), ctrl.obtenerProducto);
router.post('/', verificarToken, autorizarRoles('admin'), ctrl.crearProducto);
router.put('/:id', verificarToken, autorizarRoles('admin'), ctrl.actualizarProducto);
router.delete('/:id', verificarToken, autorizarRoles('admin'), ctrl.eliminarProducto);

module.exports = router;