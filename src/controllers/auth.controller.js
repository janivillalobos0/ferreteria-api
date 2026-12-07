const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

async function registrar(req, res, next) {
  try {
    const { nombre, email, password, rol } = req.body;
    if (!nombre || !email || !password || password.length < 6) {
      return res.status(400).json({
        ok: false,
        error: 'nombre, email y password (mínimo 6 caracteres) son obligatorios',
      });
    }

    const existe = await pool.query('SELECT id FROM usuarios WHERE email = $1', [
      email.toLowerCase().trim(),
    ]);
    if (existe.rows.length > 0) {
      return res.status(409).json({ ok: false, error: 'El correo ya está registrado' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const rolAsignado = rol === 'admin' ? 'admin' : 'cajero';

    const result = await pool.query(
      `INSERT INTO usuarios (nombre, email, password_hash, rol)
       VALUES ($1, $2, $3, $4)
       RETURNING id, nombre, email, rol`,
      [nombre.trim(), email.toLowerCase().trim(), passwordHash, rolAsignado]
    );

    return res.status(201).json({ ok: true, usuario: result.rows[0] });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ ok: false, error: 'email y password son obligatorios' });
    }

    const result = await pool.query(
      'SELECT id, nombre, email, password_hash, rol FROM usuarios WHERE email = $1',
      [email.toLowerCase().trim()]
    );
    const usuario = result.rows[0];

    if (!usuario || !usuario.activo) {
      return res.status(401).json({ ok: false, error: 'Credenciales inválidas' });
    }

    const passwordValido = await bcrypt.compare(password, usuario.password_hash);
    if (!passwordValido) {
      return res.status(401).json({ ok: false, error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    );

    return res.json({
      ok: true,
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { registrar, login };