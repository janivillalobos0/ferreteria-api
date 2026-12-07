const { Router } = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/clientes.controller');

const router = Router();

router.get('/', verificarToken, autorizarRoles('admin', 'vendedor'), ctrl.listarClientes);
router.get('/:id', verificarToken, autorizarRoles('admin', 'vendedor'), ctrl.obtenerCliente);
router.post('/', verificarToken, autorizarRoles('admin', 'vendedor'), ctrl.crearCliente);
router.put('/:id', verificarToken, autorizarRoles('admin', 'vendedor'), ctrl.actualizarCliente);
router.delete('/:id', verificarToken, autorizarRoles('admin'), ctrl.eliminarCliente);

module.exports = router;