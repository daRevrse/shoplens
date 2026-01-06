const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

/**
 * Modèle TokenBlacklist - Pour invalider les tokens JWT lors de la déconnexion
 */
const TokenBlacklist = sequelize.define('TokenBlacklist', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  token: {
    type: DataTypes.TEXT,
    allowNull: false,
    unique: true
  },
  expires_at: {
    type: DataTypes.DATE,
    allowNull: false
  }
}, {
  tableName: 'token_blacklist',
  timestamps: true,
  indexes: [
    {
      fields: ['token'],
      unique: true
    },
    {
      fields: ['expires_at']
    }
  ]
});

/**
 * Vérifie si un token est dans la blacklist
 * @param {string} token
 * @returns {Promise<boolean>}
 */
TokenBlacklist.isBlacklisted = async function(token) {
  const blacklisted = await this.findOne({
    where: { token }
  });
  return !!blacklisted;
};

/**
 * Nettoie les tokens expirés de la blacklist
 */
TokenBlacklist.cleanup = async function() {
  const now = new Date();
  await this.destroy({
    where: {
      expires_at: {
        [require('sequelize').Op.lt]: now
      }
    }
  });
};

module.exports = TokenBlacklist;
