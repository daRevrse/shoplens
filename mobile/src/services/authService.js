/**
 * Service d'authentification
 * Contient toutes les fonctions d'appel API pour l'authentification
 */

import api from './api';

/**
 * Inscription d'un utilisateur mobile
 */
export const registerUser = async (userData) => {
  try {
    const response = await api.post('/auth/register/user', {
      email: userData.email,
      password: userData.password,
      first_name: userData.firstName,
      last_name: userData.lastName,
      phone: userData.phone || null,
    });
    // Le backend renvoie {success, data: {user, token}}
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};

/**
 * Inscription d'un marchand
 */
export const registerMerchant = async (merchantData) => {
  try {
    // Construire le payload en excluant les champs optionnels non fournis
    const payload = {
      email: merchantData.email,
      password: merchantData.password,
      business_name: merchantData.businessName,
      business_type: merchantData.businessType,
      contact_name: merchantData.contactName,
      address: merchantData.address,
      city: merchantData.city,
      postal_code: merchantData.postalCode,
      country: merchantData.country || 'France',
      phone: merchantData.phone,
    };

    // Ajouter les champs optionnels seulement s'ils sont fournis
    if (merchantData.siret) payload.siret = merchantData.siret;
    if (merchantData.latitude) payload.latitude = merchantData.latitude;
    if (merchantData.longitude) payload.longitude = merchantData.longitude;
    if (merchantData.website) payload.website = merchantData.website;
    if (merchantData.description) payload.description = merchantData.description;

    const response = await api.post('/auth/register/merchant', payload);
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};

/**
 * Connexion utilisateur
 */
export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/auth/login/user', {
      email,
      password,
    });
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};

/**
 * Connexion marchand
 */
export const loginMerchant = async (email, password) => {
  try {
    const response = await api.post('/auth/login/merchant', {
      email,
      password,
    });
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};

/**
 * Récupérer le profil de l'utilisateur connecté
 */
export const getProfile = async () => {
  try {
    const response = await api.get('/auth/me');
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};

/**
 * Mise à jour profil utilisateur
 */
export const updateUserProfile = async (updates) => {
  try {
    const response = await api.put('/auth/user/profile', {
      first_name: updates.firstName,
      last_name: updates.lastName,
      phone: updates.phone,
      avatar_url: updates.avatarUrl,
    });
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};

/**
 * Mise à jour profil marchand
 */
export const updateMerchantProfile = async (updates) => {
  try {
    // Construire le payload en excluant les champs optionnels non fournis
    const payload = {};

    if (updates.businessName) payload.business_name = updates.businessName;
    if (updates.businessType) payload.business_type = updates.businessType;
    if (updates.address) payload.address = updates.address;
    if (updates.city) payload.city = updates.city;
    if (updates.postalCode) payload.postal_code = updates.postalCode;
    if (updates.phone) payload.phone = updates.phone;
    if (updates.latitude) payload.latitude = updates.latitude;
    if (updates.longitude) payload.longitude = updates.longitude;
    if (updates.website) payload.website = updates.website;
    if (updates.description) payload.description = updates.description;
    if (updates.logoUrl) payload.logo_url = updates.logoUrl;

    const response = await api.put('/auth/merchant/profile', payload);
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};

/**
 * Déconnexion
 */
export const logout = async () => {
  try {
    const response = await api.post('/auth/logout');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};

/**
 * Mot de passe oublié
 */
export const forgotPassword = async (email, userType) => {
  try {
    const response = await api.post('/auth/forgot-password', {
      email,
      user_type: userType, // 'user' ou 'merchant'
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};

/**
 * Réinitialiser le mot de passe
 */
export const resetPassword = async (token, newPassword) => {
  try {
    const response = await api.post('/auth/reset-password', {
      token,
      password: newPassword,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur réseau' };
  }
};
