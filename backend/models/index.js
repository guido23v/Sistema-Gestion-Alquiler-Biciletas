const sequelize = require('../config/database');
const Bicicleta = require('./Bicicleta');
const Cliente = require('./Cliente');
const Alquiler = require('./Alquiler');
const Estacion = require('./Estacion');

// Relaciones
Cliente.hasMany(Alquiler, { foreignKey: 'cliente_id' });
Alquiler.belongsTo(Cliente, { foreignKey: 'cliente_id' });

Bicicleta.hasMany(Alquiler, { foreignKey: 'bicicleta_id' });
Alquiler.belongsTo(Bicicleta, { foreignKey: 'bicicleta_id' });

module.exports = {
  sequelize,
  Bicicleta,
  Cliente,
  Alquiler,
  Estacion,
};
