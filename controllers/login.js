const jwt = require('jsonwebtoken');
const { secretKey } = require('../config/auth.config');

const adminCredentials = {
  username: 'admin',
  password: '1234'
};

const loginAdmin = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      error: 'Username y password son requeridos'
    });
  }

  // validar credenciales
  if (username === adminCredentials.username && password === adminCredentials.password) {
    // generar JWT
    const token = jwt.sign(
      { username, role: 'admin' },
      secretKey,
      { expiresIn: '1h' }
    );

    return res.status(200).json({
      message: 'Login exitoso',
      token
    });
  }

  res.status(401).json({
    error: 'Credenciales inválidas'
  });
};

module.exports = { loginAdmin };