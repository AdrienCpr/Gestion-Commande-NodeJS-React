const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Enseignant = require('./Enseignant');

const Cours = sequelize.define('Cours', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nom: { type: DataTypes.STRING, allowNull: false },
    id_enseignant: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Enseignant,
            key: 'id'
        }
    }
}, {
    tableName: 'cours',
    timestamps: false,
});

Cours.belongsTo(Enseignant, { foreignKey: 'id_enseignant', as: 'enseignant' });
Enseignant.hasMany(Cours, { foreignKey: 'id_enseignant', as: 'cours' });

module.exports = Cours;