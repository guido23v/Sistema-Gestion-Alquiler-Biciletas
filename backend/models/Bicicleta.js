const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Bicicleta = sequelize.define('Bicicleta', {
  bicicleta_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  codigo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  tipo: {
    type: DataTypes.ENUM('urbana', 'montaña', 'electrica', 'ruta'),
    allowNull: false,
  },
  estado: {
    type: DataTypes.ENUM('disponible', 'alquilada', 'mantenimiento', 'fuera_de_servicio'),
    allowNull: false,
    defaultValue: 'disponible',
  },
  ubicacion_actual: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'bicicletas',
  timestamps: false,
});

module.exports = Bicicleta;
