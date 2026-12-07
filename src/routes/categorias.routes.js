const { Router } = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/categorias.controller');

const router = Router();

router.get('/', verificarToken, autorizarRoles('admin', 'vendedor'), ctrl.listarCategorias);
router.get('/:id', verificarToken, autorizarRoles('admin', 'vendedor'), ctrl.obtenerCategoria);
router.post('/', verificarToken, autorizarRoles('admin'), ctrl.crearCategoria);
router.put('/:id', verificarToken, autorizarRoles('admin'), ctrl.actualizarCategoria);
router.delete('/:id', verificarToken, autorizarRoles('admin'), ctrl.eliminarCategoria);

module.exports = router;