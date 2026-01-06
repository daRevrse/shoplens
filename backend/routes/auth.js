const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate, authorizeUser, authorizeMerchant } = require('../middlewares/authenticate');
const {
  registerUserValidator,
  registerMerchantValidator,
  loginValidator,
  updateUserProfileValidator,
  updateMerchantProfileValidator,
  forgotPasswordValidator,
  resetPasswordValidator
} = require('../middlewares/validators');

/**
 * Routes d'authentification
 * Base URL: /api/auth
 */

// Inscription
router.post('/register/user', registerUserValidator, authController.registerUser);
router.post('/register/merchant', registerMerchantValidator, authController.registerMerchant);

// Connexion
router.post('/login/user', loginValidator, authController.loginUser);
router.post('/login/merchant', loginValidator, authController.loginMerchant);

// Déconnexion (route protégée)
router.post('/logout', authenticate, authController.logout);

// Profil (routes protégées)
router.get('/me', authenticate, authController.getMe);

// Mise à jour profil utilisateur (route protégée - utilisateurs uniquement)
router.put('/user/profile', authenticate, authorizeUser, updateUserProfileValidator, authController.updateUserProfile);

// Mise à jour profil marchand (route protégée - marchands uniquement)
router.put('/merchant/profile', authenticate, authorizeMerchant, updateMerchantProfileValidator, authController.updateMerchantProfile);

// Réinitialisation de mot de passe
router.post('/forgot-password', forgotPasswordValidator, authController.forgotPassword);
router.post('/reset-password', resetPasswordValidator, authController.resetPassword);

module.exports = router;
