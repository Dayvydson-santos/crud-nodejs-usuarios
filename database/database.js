const { Sequelize  } = require('sequelize');
// Cria a conexão
const sequelize = new Sequelize('cadastro', 'root', 'xxxxxx', {
  host: 'localhost',
  dialect: 'mysql'
});
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}
testConnection()
module.exports =sequelize