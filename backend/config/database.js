const { Sequelize } = require('sequelize');
const path = require('path');

// SQLite para no depender de un servidor de BD externo.
// Si prefieres MySQL/PostgreSQL, cambia esta config por:
// new Sequelize('nombre_bd', 'usuario', 'password', { host: 'localhost', dialect: 'mysql' })
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false,
});

module.exports = sequelize;
