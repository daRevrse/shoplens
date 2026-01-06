const { body } = require('express-validator');

/**
 * Validateurs pour l'authentification des utilisateurs
 */

// Validation pour l'inscription d'un utilisateur mobile
exports.registerUserValidator = [
  body('email')
    .isEmail()
    .withMessage('Email invalide')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  body('first_name')
    .trim()
    .notEmpty()
    .withMessage('Le prénom est requis')
    .isLength({ max: 100 })
    .withMessage('Le prénom ne peut pas dépasser 100 caractères'),
  body('last_name')
    .trim()
    .notEmpty()
    .withMessage('Le nom est requis')
    .isLength({ max: 100 })
    .withMessage('Le nom ne peut pas dépasser 100 caractères'),
  body('phone')
    .optional()
    .isMobilePhone()
    .withMessage('Numéro de téléphone invalide')
];

// Validation pour l'inscription d'un marchand
exports.registerMerchantValidator = [
  body('email')
    .isEmail()
    .withMessage('Email invalide')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  body('business_name')
    .trim()
    .notEmpty()
    .withMessage('Le nom de l\'entreprise est requis')
    .isLength({ max: 255 })
    .withMessage('Le nom de l\'entreprise ne peut pas dépasser 255 caractères'),
  body('contact_name')
    .trim()
    .notEmpty()
    .withMessage('Le nom du contact est requis')
    .isLength({ max: 200 })
    .withMessage('Le nom du contact ne peut pas dépasser 200 caractères'),
  body('phone')
    .notEmpty()
    .withMessage('Le numéro de téléphone est requis')
    .isMobilePhone()
    .withMessage('Numéro de téléphone invalide'),
  body('address')
    .trim()
    .notEmpty()
    .withMessage('L\'adresse est requise')
    .isLength({ max: 500 })
    .withMessage('L\'adresse ne peut pas dépasser 500 caractères'),
  body('city')
    .trim()
    .notEmpty()
    .withMessage('La ville est requise')
    .isLength({ max: 100 })
    .withMessage('La ville ne peut pas dépasser 100 caractères'),
  body('postal_code')
    .trim()
    .notEmpty()
    .withMessage('Le code postal est requis')
    .isLength({ max: 20 })
    .withMessage('Le code postal ne peut pas dépasser 20 caractères'),
  body('country')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Le pays ne peut pas dépasser 100 caractères'),
  body('latitude')
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude invalide (doit être entre -90 et 90)'),
  body('longitude')
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude invalide (doit être entre -180 et 180)'),
  body('description')
    .optional()
    .trim(),
  body('website_url')
    .optional()
    .isURL()
    .withMessage('URL du site web invalide')
];

// Validation pour la connexion (utilisateur et marchand)
exports.loginValidator = [
  body('email')
    .isEmail()
    .withMessage('Email invalide')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Le mot de passe est requis')
];

// Validation pour la mise à jour du profil utilisateur
exports.updateUserProfileValidator = [
  body('first_name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Le prénom ne peut pas être vide')
    .isLength({ max: 100 })
    .withMessage('Le prénom ne peut pas dépasser 100 caractères'),
  body('last_name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Le nom ne peut pas être vide')
    .isLength({ max: 100 })
    .withMessage('Le nom ne peut pas dépasser 100 caractères'),
  body('phone')
    .optional({ nullable: true })
    .custom((value) => {
      if (value === null || value === '') return true;
      // Validation de base du format téléphone
      return /^\+?[1-9]\d{1,14}$/.test(value);
    })
    .withMessage('Numéro de téléphone invalide'),
  body('avatar_url')
    .optional({ nullable: true })
    .isURL()
    .withMessage('URL d\'avatar invalide')
];

// Validation pour la mise à jour du profil marchand
exports.updateMerchantProfileValidator = [
  body('business_name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Le nom de l\'entreprise ne peut pas être vide')
    .isLength({ max: 255 })
    .withMessage('Le nom de l\'entreprise ne peut pas dépasser 255 caractères'),
  body('contact_name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Le nom du contact ne peut pas être vide')
    .isLength({ max: 200 })
    .withMessage('Le nom du contact ne peut pas dépasser 200 caractères'),
  body('phone')
    .optional()
    .custom((value) => {
      if (!value) return false;
      return /^\+?[1-9]\d{1,14}$/.test(value);
    })
    .withMessage('Numéro de téléphone invalide'),
  body('address')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('L\'adresse ne peut pas être vide')
    .isLength({ max: 500 })
    .withMessage('L\'adresse ne peut pas dépasser 500 caractères'),
  body('city')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('La ville ne peut pas être vide')
    .isLength({ max: 100 })
    .withMessage('La ville ne peut pas dépasser 100 caractères'),
  body('postal_code')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Le code postal ne peut pas être vide')
    .isLength({ max: 20 })
    .withMessage('Le code postal ne peut pas dépasser 20 caractères'),
  body('country')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Le pays ne peut pas dépasser 100 caractères'),
  body('latitude')
    .optional({ nullable: true })
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude invalide (doit être entre -90 et 90)'),
  body('longitude')
    .optional({ nullable: true })
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude invalide (doit être entre -180 et 180)'),
  body('description')
    .optional({ nullable: true })
    .trim(),
  body('website_url')
    .optional({ nullable: true })
    .custom((value) => {
      if (value === null || value === '') return true;
      return /^https?:\/\/.+/.test(value);
    })
    .withMessage('URL du site web invalide'),
  body('logo_url')
    .optional({ nullable: true })
    .isURL()
    .withMessage('URL du logo invalide')
];

// Validation pour la demande de réinitialisation de mot de passe
exports.forgotPasswordValidator = [
  body('email')
    .isEmail()
    .withMessage('Email invalide')
    .normalizeEmail(),
  body('user_type')
    .notEmpty()
    .withMessage('Le type d\'utilisateur est requis')
    .isIn(['user', 'merchant'])
    .withMessage('Type d\'utilisateur invalide (doit être "user" ou "merchant")')
];

// Validation pour la réinitialisation de mot de passe
exports.resetPasswordValidator = [
  body('token')
    .notEmpty()
    .withMessage('Le token est requis')
    .isLength({ min: 64, max: 64 })
    .withMessage('Format de token invalide'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Le mot de passe doit contenir au moins 6 caractères')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre')
];
