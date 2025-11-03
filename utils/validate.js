exports.applyFilters = (reservas, q) => {
  let result = reservas;

  if (q.hotel) result = result.filter(r => r.hotel.toLowerCase() === q.hotel.toLowerCase());
  if (q.estado) result = result.filter(r => r.estado.toLowerCase() === q.estado.toLowerCase());
  if (q.tipo_habitacion) result = result.filter(r => r.tipo_habitacion.toLowerCase() === q.tipo_habitacion.toLowerCase());
  if (q.num_huespedes) result = result.filter(r => r.num_huespedes == q.num_huespedes);

  // Filtro por rango de fechas
  if (q.fecha_inicio && q.fecha_fin) {
    result = result.filter(r =>
      !(r.fecha_fin < q.fecha_inicio || r.fecha_inicio > q.fecha_fin)
    );
  }

  return result;
};
