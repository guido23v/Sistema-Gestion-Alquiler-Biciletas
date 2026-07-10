const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const bicicletasRouter = require('./routes/bicicletas');
const clientesRouter = require('./routes/clientes');
const alquileresRouter = require('./routes/alquileres');
const estacionesRouter = require('./routes/estaciones');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/bicicletas', bicicletasRouter);
app.use('/api/clientes', clientesRouter);
app.use('/api/alquileres', alquileresRouter);
app.use('/api/estaciones', estacionesRouter);

app.get('/', (req, res) => {
  res.json({ mensaje: 'API Sistema de Gestión de Alquiler de Bicicletas' });
});

sequelize.sync().then(() => {
  console.log('Base de datos sincronizada');
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('Error al conectar con la base de datos:', err);
});
