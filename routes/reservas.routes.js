const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/reservas.controller');

router.post('/', ctrl.crearReserva);
router.get('/', ctrl.listarReservas);
router.get('/:id', ctrl.obtenerReserva);
router.put('/:id', ctrl.actualizarReserva);
router.delete('/:id', ctrl.eliminarReserva);

module.exports = router;
