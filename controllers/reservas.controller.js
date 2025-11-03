const { v4: uuid } = require('uuid');
const store = require('../data/store');
const { applyFilters } = require('../utils/validate');

// Crear reserva
exports.crearReserva = async (req, res) => {
  const { hotel, tipo_habitacion, num_huespedes, fecha_inicio, fecha_fin, estado } = req.body;

  if (!hotel || !tipo_habitacion || !num_huespedes || !fecha_inicio || !fecha_fin) {
    return res.status(400).json({ error: 'Faltan datos obligatorios' });
  }

  const nueva = {
    id: uuid(),
    hotel,
    tipo_habitacion,
    num_huespedes,
    fecha_inicio,
    fecha_fin,
    estado: estado || 'pendiente'
  };

  const data = await store.read();
  data.reservas.push(nueva);
  await store.write(data);

  res.status(201).json(nueva);
};

// Listar todas las reservas con filtros
exports.listarReservas = async (req, res) => {
  const data = await store.read();
  const filtradas = applyFilters(data.reservas, req.query);
  res.json(filtradas);
};

// Obtener una reserva por ID
exports.obtenerReserva = async (req, res) => {
  const data = await store.read();
  const reserva = data.reservas.find(r => r.id === req.params.id);
  if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada' });
  res.json(reserva);
};

// Actualizar reserva
exports.actualizarReserva = async (req, res) => {
  const data = await store.read();
  const i = data.reservas.findIndex(r => r.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: 'Reserva no encontrada' });

  data.reservas[i] = { ...data.reservas[i], ...req.body };
  await store.write(data);
  res.json(data.reservas[i]);
};

// Eliminar reserva
exports.eliminarReserva = async (req, res) => {
  const data = await store.read();
  const nuevo = data.reservas.filter(r => r.id !== req.params.id);

  if (nuevo.length === data.reservas.length)
    return res.status(404).json({ error: 'Reserva no encontrada' });

  await store.write({ reservas: nuevo });
  res.status(204).send();
};
