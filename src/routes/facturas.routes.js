const { Router } = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');
const {
  obtenerFacturas,
  obtenerFacturaPorId,
  crearFactura,
  eliminarFactura
} = require('../controllers/facturas.controller');

const router = Router();

router.get('/', verificarToken, autorizarRoles('admin', 'vendedor'), obtenerFacturas);
router.get('/:id', verificarToken, autorizarRoles('admin', 'vendedor'), obtenerFacturaPorId);
router.post('/', verificarToken, autorizarRoles('admin', 'vendedor'), crearFactura);
router.delete('/:id', verificarToken, autorizarRoles('admin'), eliminarFactura);

module.exports = router;