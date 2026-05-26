const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Menu = sequelize.define('Menu', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  categoria: {
    type: DataTypes.ENUM('entradas', 'platos', 'postres', 'bebidas'),
    allowNull: false,
  },
  imagen_url: { type: DataTypes.STRING(255) },
  disponible: { type: DataTypes.BOOLEAN, defaultValue: true },
}, {
  tableName: 'menus',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Menu;
