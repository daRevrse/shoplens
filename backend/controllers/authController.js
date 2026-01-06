const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const Merchant = require('../models/Merchant');
const TokenBlacklist = require('../models/TokenBlacklist');
const PasswordReset = require('../models/PasswordReset');
const emailService = require('../services/emailService');

/**
 * Génère un token JWT
 * @param {Object} payload - Données à inclure dans le token
 * @returns {string} Token JWT
 */
const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

/**
 * Inscription d'un utilisateur mobile
 * POST /api/auth/register/user
 */
exports.registerUser = async (req, res) => {
  try {
    // Validation des inputs
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Erreurs de validation',
        errors: errors.array()
      });
    }

    const { email, password, first_name, last_name, phone } = req.body;

    // Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Un compte utilisateur existe déjà avec cet email'
      });
    }

    // Créer l'utilisateur
    const user = await User.create({
      email,
      password,
      first_name,
      last_name,
      phone
    });

    // Générer le token JWT
    const token = generateToken({
      id: user.id,
      email: user.email,
      type: 'user'
    });

    res.status(201).json({
      success: true,
      message: 'Utilisateur créé avec succès',
      data: {
        user: user.toJSON(),
        token
      }
    });

  } catch (error) {
    console.error('Erreur registerUser:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du compte',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Inscription d'un marchand
 * POST /api/auth/register/merchant
 */
exports.registerMerchant = async (req, res) => {
  try {
    // Validation des inputs
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Erreurs de validation',
        errors: errors.array()
      });
    }

    const {
      email,
      password,
      business_name,
      contact_name,
      phone,
      address,
      city,
      postal_code,
      country,
      latitude,
      longitude,
      description,
      website_url
    } = req.body;

    // Vérifier si l'email existe déjà
    const existingMerchant = await Merchant.findOne({ where: { email } });
    if (existingMerchant) {
      return res.status(400).json({
        success: false,
        message: 'Un compte marchand existe déjà avec cet email'
      });
    }

    // Créer le marchand
    const merchant = await Merchant.create({
      email,
      password,
      business_name,
      contact_name,
      phone,
      address,
      city,
      postal_code,
      country: country || 'France',
      latitude,
      longitude,
      description,
      website_url
    });

    // Générer le token JWT
    const token = generateToken({
      id: merchant.id,
      email: merchant.email,
      type: 'merchant'
    });

    res.status(201).json({
      success: true,
      message: 'Compte marchand créé avec succès',
      data: {
        merchant: merchant.toJSON(),
        token
      }
    });

  } catch (error) {
    console.error('Erreur registerMerchant:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du compte marchand',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Connexion d'un utilisateur
 * POST /api/auth/login/user
 */
exports.loginUser = async (req, res) => {
  try {
    // Validation des inputs
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Erreurs de validation',
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Chercher l'utilisateur
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email ou mot de passe incorrect'
      });
    }

    // Vérifier si le compte est actif
    if (!user.is_active) {
      return res.status(403).json({
        success: false,
        message: 'Votre compte a été désactivé. Contactez le support.'
      });
    }

    // Vérifier le mot de passe
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email ou mot de passe incorrect'
      });
    }

    // Mettre à jour la date de dernière connexion
    await user.update({ last_login: new Date() });

    // Générer le token JWT
    const token = generateToken({
      id: user.id,
      email: user.email,
      type: 'user'
    });

    res.status(200).json({
      success: true,
      message: 'Connexion réussie',
      data: {
        user: user.toJSON(),
        token
      }
    });

  } catch (error) {
    console.error('Erreur loginUser:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la connexion',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Connexion d'un marchand
 * POST /api/auth/login/merchant
 */
exports.loginMerchant = async (req, res) => {
  try {
    // Validation des inputs
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Erreurs de validation',
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Chercher le marchand
    const merchant = await Merchant.findOne({ where: { email } });
    if (!merchant) {
      return res.status(401).json({
        success: false,
        message: 'Email ou mot de passe incorrect'
      });
    }

    // Vérifier si le compte est actif
    if (!merchant.is_active) {
      return res.status(403).json({
        success: false,
        message: 'Votre compte a été désactivé. Contactez le support.'
      });
    }

    // Vérifier le mot de passe
    const isPasswordValid = await merchant.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email ou mot de passe incorrect'
      });
    }

    // Mettre à jour la date de dernière connexion
    await merchant.update({ last_login: new Date() });

    // Générer le token JWT
    const token = generateToken({
      id: merchant.id,
      email: merchant.email,
      type: 'merchant'
    });

    res.status(200).json({
      success: true,
      message: 'Connexion réussie',
      data: {
        merchant: merchant.toJSON(),
        token
      }
    });

  } catch (error) {
    console.error('Erreur loginMerchant:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la connexion',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Récupérer le profil de l'utilisateur connecté
 * GET /api/auth/me
 */
exports.getMe = async (req, res) => {
  try {
    // req.user est défini par le middleware authenticate
    const { type, id } = req.user;

    let userData;
    if (type === 'user') {
      userData = await User.findByPk(id);
    } else if (type === 'merchant') {
      userData = await Merchant.findByPk(id);
    }

    if (!userData) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        user: userData.toJSON(),
        type
      }
    });

  } catch (error) {
    console.error('Erreur getMe:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du profil',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Déconnexion - Ajoute le token JWT à la blacklist
 * POST /api/auth/logout
 */
exports.logout = async (req, res) => {
  try {
    const token = req.token; // Récupéré du middleware authenticate

    // Décoder le token pour obtenir la date d'expiration
    const decoded = jwt.decode(token);
    const expiresAt = new Date(decoded.exp * 1000);

    // Ajouter le token à la blacklist
    await TokenBlacklist.create({
      token,
      expires_at: expiresAt
    });

    res.status(200).json({
      success: true,
      message: 'Déconnexion réussie'
    });

  } catch (error) {
    console.error('Erreur logout:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la déconnexion',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Mettre à jour le profil utilisateur
 * PUT /api/auth/user/profile
 */
exports.updateUserProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Erreurs de validation',
        errors: errors.array()
      });
    }

    const userId = req.user.id;
    const { first_name, last_name, phone, avatar_url } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    // Mettre à jour les champs
    await user.update({
      first_name: first_name || user.first_name,
      last_name: last_name || user.last_name,
      phone: phone !== undefined ? phone : user.phone,
      avatar_url: avatar_url !== undefined ? avatar_url : user.avatar_url
    });

    res.status(200).json({
      success: true,
      message: 'Profil mis à jour avec succès',
      data: {
        user: user.toJSON()
      }
    });

  } catch (error) {
    console.error('Erreur updateUserProfile:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du profil',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Mettre à jour le profil marchand
 * PUT /api/auth/merchant/profile
 */
exports.updateMerchantProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Erreurs de validation',
        errors: errors.array()
      });
    }

    const merchantId = req.user.id;
    const {
      business_name,
      contact_name,
      phone,
      address,
      city,
      postal_code,
      country,
      latitude,
      longitude,
      description,
      website_url,
      logo_url
    } = req.body;

    const merchant = await Merchant.findByPk(merchantId);
    if (!merchant) {
      return res.status(404).json({
        success: false,
        message: 'Marchand non trouvé'
      });
    }

    // Mettre à jour les champs
    await merchant.update({
      business_name: business_name || merchant.business_name,
      contact_name: contact_name || merchant.contact_name,
      phone: phone || merchant.phone,
      address: address || merchant.address,
      city: city || merchant.city,
      postal_code: postal_code || merchant.postal_code,
      country: country || merchant.country,
      latitude: latitude !== undefined ? latitude : merchant.latitude,
      longitude: longitude !== undefined ? longitude : merchant.longitude,
      description: description !== undefined ? description : merchant.description,
      website_url: website_url !== undefined ? website_url : merchant.website_url,
      logo_url: logo_url !== undefined ? logo_url : merchant.logo_url
    });

    res.status(200).json({
      success: true,
      message: 'Profil marchand mis à jour avec succès',
      data: {
        merchant: merchant.toJSON()
      }
    });

  } catch (error) {
    console.error('Erreur updateMerchantProfile:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du profil marchand',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Demande de réinitialisation de mot de passe
 * POST /api/auth/forgot-password
 */
exports.forgotPassword = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Erreurs de validation',
        errors: errors.array()
      });
    }

    const { email, user_type } = req.body;

    // Valider le type d'utilisateur
    if (!['user', 'merchant'].includes(user_type)) {
      return res.status(400).json({
        success: false,
        message: 'Type d\'utilisateur invalide'
      });
    }

    // Vérifier que l'email existe
    let userExists;
    if (user_type === 'user') {
      userExists = await User.findOne({ where: { email } });
    } else {
      userExists = await Merchant.findOne({ where: { email } });
    }

    // Pour des raisons de sécurité, on retourne toujours succès
    // même si l'email n'existe pas (évite l'énumération d'utilisateurs)
    if (!userExists) {
      return res.status(200).json({
        success: true,
        message: 'Si cet email existe, un lien de réinitialisation a été envoyé'
      });
    }

    // Vérifier que le compte est actif
    if (!userExists.is_active) {
      return res.status(403).json({
        success: false,
        message: 'Ce compte a été désactivé'
      });
    }

    // Créer un token de réinitialisation
    const resetToken = await PasswordReset.createToken(email, user_type);

    // Envoyer l'email
    await emailService.sendPasswordResetEmail(email, resetToken.token, user_type);

    res.status(200).json({
      success: true,
      message: 'Un email de réinitialisation a été envoyé',
      // En développement, renvoyer le token pour faciliter les tests
      ...(process.env.NODE_ENV === 'development' && { token: resetToken.token })
    });

  } catch (error) {
    console.error('Erreur forgotPassword:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'envoi de l\'email',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Réinitialisation du mot de passe avec token
 * POST /api/auth/reset-password
 */
exports.resetPassword = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Erreurs de validation',
        errors: errors.array()
      });
    }

    const { token, password } = req.body;

    // Valider le token
    const resetToken = await PasswordReset.validateToken(token);

    if (!resetToken) {
      return res.status(400).json({
        success: false,
        message: 'Token invalide ou expiré'
      });
    }

    // Trouver l'utilisateur
    let user;
    if (resetToken.user_type === 'user') {
      user = await User.findOne({ where: { email: resetToken.email } });
    } else {
      user = await Merchant.findOne({ where: { email: resetToken.email } });
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    // Mettre à jour le mot de passe
    await user.update({ password });

    // Marquer le token comme utilisé
    await PasswordReset.markAsUsed(token);

    // Invalider tous les tokens JWT existants en les ajoutant à la blacklist
    // (optionnel mais recommandé pour la sécurité)

    // Envoyer un email de confirmation
    await emailService.sendPasswordChangedEmail(resetToken.email, resetToken.user_type);

    res.status(200).json({
      success: true,
      message: 'Mot de passe réinitialisé avec succès'
    });

  } catch (error) {
    console.error('Erreur resetPassword:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la réinitialisation du mot de passe',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
