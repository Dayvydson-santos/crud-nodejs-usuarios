const {DataTypes} = require('sequelize');
const sequelize = require('../database/database'); // Importa a conexão


const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  idade: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
}, {
  tableName: 'usuarios',  // nome exato da tabela no banco
  timestamps: false,      // se não tiver colunas createdAt e updatedAt
});


module.exports =Usuario