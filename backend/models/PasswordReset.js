const { DataTypes } = require('sequelize');
const crypto = require('crypto');
const { sequelize } = require('../config/database');

/**
 * Modèle PasswordReset - Gère les tokens de réinitialisation de mot de passe
 */
const PasswordReset = sequelize.define('PasswordReset', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      isEmail: {
        msg: 'Format d\'email invalide'
      }
    }
  },
  token: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  user_type: {
    type: DataTypes.ENUM('user', 'merchant'),
    allowNull: false,
    comment: 'Type d\'utilisateur: user (mobile) ou merchant'
  },
  expires_at: {
    type: DataTypes.DATE,
    allowNull: false
  },
  used: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: 'Indique si le token a déjà été utilisé'
  }
}, {
  tableName: 'password_resets',
  timestamps: true,
  indexes: [
    {
      fields: ['email']
    },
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
 * Génère un token de réinitialisation sécurisé
 * @returns {string} Token hexadécimal
 */
PasswordReset.generateToken = function() {
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Crée un nouveau token de réinitialisation
 * @param {string} email - Email de l'utilisateur
 * @param {string} userType - Type d'utilisateur ('user' ou 'merchant')
 * @returns {Promise<Object>} Token créé
 */
PasswordReset.createToken = async function(email, userType) {
  // Invalider les anciens tokens non utilisés pour cet email
  await this.update(
    { used: true },
    {
      where: {
        email,
        user_type: userType,
        used: false
      }
    }
  );

  // Créer un nouveau token valide 1 heure
  const token = this.generateToken();
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 heure

  return await this.create({
    email,
    token,
    user_type: userType,
    expires_at: expiresAt
  });
};

/**
 * Valide un token de réinitialisation
 * @param {string} token - Token à valider
 * @returns {Promise<Object|null>} Token valide ou null
 */
PasswordReset.validateToken = async function(token) {
  const resetToken = await this.findOne({
    where: {
      token,
      used: false
    }
  });

  if (!resetToken) {
    return null;
  }

  // Vérifier si le token est expiré
  if (new Date() > resetToken.expires_at) {
    return null;
  }

  return resetToken;
};

/**
 * Marque un token comme utilisé
 * @param {string} token - Token à marquer
 */
PasswordReset.markAsUsed = async function(token) {
  await this.update(
    { used: true },
    { where: { token } }
  );
};

/**
 * Nettoie les tokens expirés (à exécuter périodiquement)
 */
PasswordReset.cleanup = async function() {
  const now = new Date();
  await this.destroy({
    where: {
      expires_at: {
        [require('sequelize').Op.lt]: now
      }
    }
  });
};

module.exports = PasswordReset;
