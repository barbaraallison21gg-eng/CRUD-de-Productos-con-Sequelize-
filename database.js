const { Sequelize } = require('sequelize');
require('dotenv').config(); // Carga las variables del archivo .env

// Instancia de Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME, 
  process.env.DB_USER, 
  process.env.DB_PASSWORD, 
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false // Para no llenar la consola de SQL puro
  }
);

module.exports = sequelize;