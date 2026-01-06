const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');
const { sequelize } = require('../config/database');

/**
 * Modèle Merchant - Représente les commerçants qui vendent des produits
 */
const Merchant = sequelize.define('Merchant', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: {
      msg: 'Cet email est déjà utilisé'
    },
    validate: {
      isEmail: {
        msg: 'Format d\'email invalide'
      }
    }
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      len: {
        args: [6, 255],
        msg: 'Le mot de passe doit contenir au moins 6 caractères'
      }
    }
  },
  business_name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Le nom de l\'entreprise est requis'
      }
    }
  },
  contact_name: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Le nom du contact est requis'
      }
    }
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Le numéro de téléphone est requis'
      }
    }
  },
  address: {
    type: DataTypes.STRING(500),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'L\'adresse est requise'
      }
    }
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  postal_code: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'France'
  },
  latitude: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: true,
    validate: {
      min: -90,
      max: 90
    }
  },
  longitude: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: true,
    validate: {
      min: -180,
      max: 180
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  website_url: {
    type: DataTypes.STRING(500),
    allowNull: true,
    validate: {
      isUrl: {
        msg: 'Format d\'URL invalide'
      }
    }
  },
  logo_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  is_verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  last_login: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'merchants',
  timestamps: true,
  hooks: {
    // Hash le mot de passe avant de créer le marchand
    beforeCreate: async (merchant) => {
      if (merchant.password) {
        const salt = await bcrypt.genSalt(10);
        merchant.password = await bcrypt.hash(merchant.password, salt);
      }
    },
    // Hash le mot de passe avant de mettre à jour si modifié
    beforeUpdate: async (merchant) => {
      if (merchant.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        merchant.password = await bcrypt.hash(merchant.password, salt);
      }
    }
  }
});

/**
 * Méthode d'instance pour vérifier le mot de passe
 * @param {string} password - Mot de passe en clair
 * @returns {Promise<boolean>}
 */
Merchant.prototype.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

/**
 * Méthode pour obtenir le marchand sans le mot de passe
 * @returns {Object}
 */
Merchant.prototype.toJSON = function() {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = Merchant;
