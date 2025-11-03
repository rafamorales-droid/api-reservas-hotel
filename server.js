require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

// Ruta principal de prueba
app.get('/', (req, res) => {
  res.send('API de Reservas de Hotel funcionando ✅');
});

// Importar rutas
const reservasRouter = require('./routes/reservas.routes');
app.use('/api/reservas', reservasRouter);

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 API running on http://localhost:${PORT}`);
});
