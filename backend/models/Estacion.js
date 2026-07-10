const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Estacion = sequelize.define('Estacion', {
  estacion_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  direccion: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  capacidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1 },
  },
  ciudad: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'estaciones',
  timestamps: false,
});

module.exports = Estacion;
