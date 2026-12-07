const pool = require('../config/db');

async function reporteVentas(req, res, next) {
  try {
    const { desde, hasta } = req.query;
    const result = await pool.query(
      `SELECT
         COUNT(*)::int AS total_facturas,
         COALESCE(SUM(total), 0)::numeric(12,2) AS monto_total,
         COALESCE(AVG(total), 0)::numeric(12,2) AS ticket_promedio
       FROM facturas
       WHERE ($1::timestamp IS NULL OR creado_en >= $1::timestamp)
         AND ($2::timestamp IS NULL OR creado_en <= $2::timestamp)`,
      [desde || null, hasta ? `${hasta} 23:59:59` : null]
    );
    return res.json({ ok: true, reporte: result.rows[0] });
  } catch (err) {
    return next(err);
  }
}

async function reporteTopProductos(req, res, next) {
  try {
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 5, 1), 50);
    const result = await pool.query(
      `SELECT
         p.id, p.codigo_barras, p.nombre,
         COALESCE(SUM(fd.cantidad), 0)::int AS unidades_vendidas,
         COALESCE(SUM(fd.subtotal), 0)::numeric(12,2) AS ingresos_totales
       FROM productos p
       LEFT JOIN factura_detalle fd ON fd.producto_id = p.id
       GROUP BY p.id, p.codigo_barras, p.nombre
       ORDER BY unidades_vendidas DESC
       LIMIT $1`,
      [limit]
    );
    return res.json({ ok: true, productos: result.rows });
  } catch (err) {
    return next(err);
  }
}

async function reporteStockBajo(req, res, next) {
  try {
    const umbral = Math.max(parseInt(req.query.umbral, 10) || 5, 0);
    const result = await pool.query(
      `SELECT id, codigo_barras, nombre, stock, precio, categoria_id
       FROM productos
       WHERE stock <= $1
       ORDER BY stock ASC, nombre ASC`,
      [umbral]
    );
    return res.json({ ok: true, umbral, productos: result.rows });
  } catch (err) {
    return next(err);
  }
}

module.exports = { reporteVentas, reporteTopProductos, reporteStockBajo };