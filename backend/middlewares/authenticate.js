const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Merchant = require('../models/Merchant');
const TokenBlacklist = require('../models/TokenBlacklist');

/**
 * Middleware d'authentification JWT
 * Vérifie le token JWT et attache l'utilisateur à req.user
 */
const authenticate = async (req, res, next) => {
  try {
    // Récupérer le token du header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Token d\'authentification manquant'
      });
    }

    // Extraire le token
    const token = authHeader.substring(7); // Enlever "Bearer "

    // Vérifier si le token est dans la blacklist
    const isBlacklisted = await TokenBlacklist.isBlacklisted(token);
    if (isBlacklisted) {
      return res.status(401).json({
        success: false,
        message: 'Token révoqué. Veuillez vous reconnecter.'
      });
    }

    // Vérifier et décoder le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attacher le token à req pour pouvoir l'utiliser plus tard (déconnexion)
    req.token = token;

    // Vérifier que l'utilisateur existe toujours
    let user;
    if (decoded.type === 'user') {
      user = await User.findByPk(decoded.id);
    } else if (decoded.type === 'merchant') {
      user = await Merchant.findByPk(decoded.id);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    // Vérifier que le compte est actif
    if (!user.is_active) {
      return res.status(403).json({
        success: false,
        message: 'Compte désactivé'
      });
    }

    // Attacher les informations de l'utilisateur à la requête
    req.user = {
      id: decoded.id,
      email: decoded.email,
      type: decoded.type
    };

    next();

  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Token invalide'
      });
    }

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expiré'
      });
    }

    console.error('Erreur authenticate middleware:', error);
    return res.status(500).json({
      success: false,
      message: 'Erreur d\'authentification'
    });
  }
};

/**
 * Middleware pour autoriser uniquement les utilisateurs mobiles
 */
const authorizeUser = (req, res, next) => {
  if (req.user.type !== 'user') {
    return res.status(403).json({
      success: false,
      message: 'Accès réservé aux utilisateurs mobiles'
    });
  }
  next();
};

/**
 * Middleware pour autoriser uniquement les marchands
 */
const authorizeMerchant = (req, res, next) => {
  if (req.user.type !== 'merchant') {
    return res.status(403).json({
      success: false,
      message: 'Accès réservé aux marchands'
    });
  }
  next();
};

module.exports = {
  authenticate,
  authorizeUser,
  authorizeMerchant
};
