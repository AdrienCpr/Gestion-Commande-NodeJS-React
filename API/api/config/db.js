const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('gestion_commande', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false,
});

module.exports = sequelize;

//24 99 -16