const { DataTypes } = require('sequelize');
const sequelize = require('./database');

const Producto = sequelize.define('Producto', {
  // Sequelize crea el ID automáticamente, no hace falta ponerlo
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  precio: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  timestamps: true // Crea columnas createdAt y updatedAt automáticamente
});

module.exports = Producto;