const jwt = require('jsonwebtoken');
const { secretKey } = require('../config/auth.config');

const validarToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      error: 'Token no proporcionado'
    });
  }

  try {
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      error: 'Token inválido o expirado'
    });
  }
};

module.exports = { validarToken };