const { Router } = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');
const {
  reporteVentas,
  reporteTopProductos,
  reporteStockBajo,
} = require('../controllers/reportes.controller');

const router = Router();
router.get('/ventas', verificarToken, autorizarRoles('admin'), reporteVentas);
router.get('/top-productos', verificarToken, autorizarRoles('admin'), reporteTopProductos);
router.get('/stock-bajo', verificarToken, autorizarRoles('admin'), reporteStockBajo);

module.exports = router;