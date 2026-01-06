/**
 * Contexte d'authentification
 * Gère l'état global de l'authentification (user, token, loading)
 */

import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/config';
import * as authService from '../services/authService';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'user' ou 'merchant'
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * Charge les données d'authentification au démarrage
   */
  useEffect(() => {
    loadStoredAuth();
  }, []);

  /**
   * Charge le token et les données utilisateur depuis AsyncStorage
   */
  const loadStoredAuth = async () => {
    try {
      const storedToken = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      const storedUserData = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
      const storedUserType = await AsyncStorage.getItem(STORAGE_KEYS.USER_TYPE);

      if (storedToken && storedUserData && storedUserType) {
        setToken(storedToken);
        setUser(JSON.parse(storedUserData));
        setUserType(storedUserType);

        // Rafraîchir le profil depuis l'API
        try {
          const response = await authService.getProfile();
          const userOrMerchant = response.user || response.merchant;
          if (userOrMerchant) {
            setUser(userOrMerchant);
          }
        } catch (error) {
          console.error('Erreur rafraîchissement profil:', error);
          // Si le token est invalide, déconnecter
          if (error.status === 401) {
            await handleLogout();
          }
        }
      }
    } catch (error) {
      console.error('Erreur chargement auth:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Sauvegarde les données d'authentification dans AsyncStorage
   */
  const saveAuth = async (authToken, userData, type) => {
    try {
      // Validation des données
      if (!authToken || !userData || !type) {
        throw new Error('Données d\'authentification invalides');
      }

      await AsyncStorage.multiSet([
        [STORAGE_KEYS.AUTH_TOKEN, authToken],
        [STORAGE_KEYS.USER_DATA, JSON.stringify(userData)],
        [STORAGE_KEYS.USER_TYPE, type],
      ]);
      setToken(authToken);
      setUser(userData);
      setUserType(type);
    } catch (error) {
      console.error('Erreur sauvegarde auth:', error);
      throw error;
    }
  };

  /**
   * Inscription utilisateur
   */
  const register = async (userData, type = 'user') => {
    try {
      let response;
      if (type === 'user') {
        response = await authService.registerUser(userData);
      } else {
        response = await authService.registerMerchant(userData);
      }

      console.log('Réponse inscription:', response);

      // Le backend renvoie {user, token} pour les users et {merchant, token} pour les marchands
      const userOrMerchant = response.user || response.merchant;

      // Vérifier que la réponse contient bien les données nécessaires
      if (!response || !response.token || !userOrMerchant) {
        throw new Error('Réponse du serveur invalide');
      }

      await saveAuth(response.token, userOrMerchant, type);
      return response;
    } catch (error) {
      console.error('Erreur inscription:', error);
      throw error;
    }
  };

  /**
   * Connexion
   */
  const login = async (email, password, type = 'user') => {
    try {
      let response;
      if (type === 'user') {
        response = await authService.loginUser(email, password);
      } else {
        response = await authService.loginMerchant(email, password);
      }

      // Le backend renvoie {user, token} pour les users et {merchant, token} pour les marchands
      const userOrMerchant = response.user || response.merchant;

      await saveAuth(response.token, userOrMerchant, type);
      return response;
    } catch (error) {
      throw error;
    }
  };

  /**
   * Déconnexion
   */
  const logout = async () => {
    try {
      // Appeler l'API pour blacklister le token
      await authService.logout();
    } catch (error) {
      console.error('Erreur logout API:', error);
    } finally {
      await handleLogout();
    }
  };

  /**
   * Nettoyage complet des données d'authentification
   */
  const handleLogout = async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.AUTH_TOKEN,
        STORAGE_KEYS.USER_DATA,
        STORAGE_KEYS.USER_TYPE,
      ]);
      setToken(null);
      setUser(null);
      setUserType(null);
    } catch (error) {
      console.error('Erreur nettoyage logout:', error);
    }
  };

  /**
   * Mise à jour du profil utilisateur
   */
  const updateProfile = async (updates) => {
    try {
      let response;
      if (userType === 'user') {
        response = await authService.updateUserProfile(updates);
      } else {
        response = await authService.updateMerchantProfile(updates);
      }

      // Le backend renvoie {user} pour les users et {merchant} pour les marchands
      const updatedUser = response.user || response.merchant;
      setUser(updatedUser);
      await AsyncStorage.setItem(
        STORAGE_KEYS.USER_DATA,
        JSON.stringify(updatedUser)
      );
      return response;
    } catch (error) {
      throw error;
    }
  };

  /**
   * Mot de passe oublié
   */
  const forgotPassword = async (email, type = 'user') => {
    try {
      const response = await authService.forgotPassword(email, type);
      return response;
    } catch (error) {
      throw error;
    }
  };

  /**
   * Réinitialiser le mot de passe
   */
  const resetPassword = async (token, newPassword) => {
    try {
      const response = await authService.resetPassword(token, newPassword);
      return response;
    } catch (error) {
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userType,
        token,
        loading,
        isAuthenticated: !!token && !!user,
        register,
        login,
        logout,
        updateProfile,
        forgotPassword,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Hook personnalisé pour utiliser le contexte d'authentification
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

export default AuthContext;
