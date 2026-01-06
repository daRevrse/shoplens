const { sequelize } = require('../config/database');
const User = require('./User');
const Merchant = require('./Merchant');
const TokenBlacklist = require('./TokenBlacklist');
const PasswordReset = require('./PasswordReset');

/**
 * Fichier central pour gérer tous les modèles et leurs associations
 */

// Ici nous définirons les associations entre modèles quand nécessaire
// Exemple: User.hasMany(Search), Product.belongsTo(Merchant), etc.

const db = {
  sequelize,
  User,
  Merchant,
  TokenBlacklist,
  PasswordReset
};

/**
 * Synchronise tous les modèles avec la base de données
 * @param {boolean} force - Si true, supprime et recrée les tables
 */
db.sync = async (force = false) => {
  try {
    await sequelize.sync({ force });
    console.log('✅ Modèles synchronisés avec la base de données');
  } catch (error) {
    console.error('❌ Erreur de synchronisation:', error);
    throw error;
  }
};

module.exports = db;
