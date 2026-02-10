const express = require('express');
const router = express.Router();
const { obtenerJugadores, registrarJugador } = require('../controllers/jugadores');
const { obtenerEquipos, agregarEquipo } = require('../controllers/equipos');
const { loginAdmin } = require('../controllers/login');
const { validarToken } = require('../middlewares/validarToken');

router.post('/login', loginAdmin);
router.get('/equipos', obtenerEquipos);
router.post('/equipos', validarToken, agregarEquipo);
router.get('/equipos/:teamID/jugadores', obtenerJugadores);
router.post('/equipos/:teamID/jugadores', validarToken, registrarJugador);

module.exports = router;