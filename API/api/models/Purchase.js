const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Product = require('./Product');

const Purchase = sequelize.define('Purchase', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: Product, key: 'id' }
    },
    quantity: { type: DataTypes.INTEGER, allowNull: false },
    purchase_price: { type: DataTypes.FLOAT, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false }
}, { tableName: 'purchases', timestamps: false });

Purchase.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
module.exports = Purchase;