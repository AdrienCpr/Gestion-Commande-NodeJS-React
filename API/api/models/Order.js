const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Client = require('./Client');

const Order = sequelize.define('Order', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    client_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: Client, key: 'id' }
    },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    total: { type: DataTypes.FLOAT, allowNull: false }
}, { tableName: 'orders', timestamps: false });

Order.belongsTo(Client, { foreignKey: 'client_id', as: 'client' });
module.exports = Order;