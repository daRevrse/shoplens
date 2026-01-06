/**
 * Configuration de l'application
 */

// URL de l'API backend
// En développement: utiliser l'IP locale de votre machine ou localhost
// Pour Expo: utiliser l'IP de votre machine (pas localhost!)
export const API_BASE_URL = __DEV__
  ? "http://192.168.1.97:3000/api" // Changez cette IP selon votre réseau local
  : "https://api.shoplens.com/api"; // URL de production

// Configuration API
export const API_TIMEOUT = 30000; // 30 secondes

// Clés AsyncStorage
export const STORAGE_KEYS = {
  AUTH_TOKEN: "@shoplens_auth_token",
  USER_DATA: "@shoplens_user_data",
  USER_TYPE: "@shoplens_user_type", // 'user' ou 'merchant'
};

// Autres constantes
export const APP_NAME = "ShopLens";
export const APP_VERSION = "1.0.0";
