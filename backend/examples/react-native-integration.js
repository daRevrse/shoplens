/**
 * Exemple d'intégration de l'API ShopLens dans React Native
 *
 * Installation: npm install axios @react-native-async-storage/async-storage
 */

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configuration de l'URL de base
const API_BASE_URL = 'http://localhost:3000/api'; // À remplacer par l'URL de production

// Créer une instance axios avec configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Intercepteur pour ajouter le token automatiquement
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs de réponse
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expiré, déconnecter l'utilisateur
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      // Rediriger vers l'écran de connexion
      // navigation.navigate('Login');
    }
    return Promise.reject(error);
  }
);

/**
 * Service d'authentification
 */
export const authService = {
  /**
   * Inscription d'un utilisateur
   */
  registerUser: async (userData) => {
    try {
      const response = await api.post('/auth/register/user', userData);

      if (response.data.success) {
        // Sauvegarder le token
        await AsyncStorage.setItem('userToken', response.data.data.token);
        await AsyncStorage.setItem('userData', JSON.stringify(response.data.data.user));
        await AsyncStorage.setItem('userType', 'user');
      }

      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Erreur réseau' };
    }
  },

  /**
   * Connexion d'un utilisateur
   */
  loginUser: async (email, password) => {
    try {
      const response = await api.post('/auth/login/user', {
        email,
        password
      });

      if (response.data.success) {
        // Sauvegarder le token et les données utilisateur
        await AsyncStorage.setItem('userToken', response.data.data.token);
        await AsyncStorage.setItem('userData', JSON.stringify(response.data.data.user));
        await AsyncStorage.setItem('userType', 'user');
      }

      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Erreur réseau' };
    }
  },

  /**
   * Inscription d'un marchand
   */
  registerMerchant: async (merchantData) => {
    try {
      const response = await api.post('/auth/register/merchant', merchantData);

      if (response.data.success) {
        await AsyncStorage.setItem('userToken', response.data.data.token);
        await AsyncStorage.setItem('userData', JSON.stringify(response.data.data.merchant));
        await AsyncStorage.setItem('userType', 'merchant');
      }

      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Erreur réseau' };
    }
  },

  /**
   * Connexion d'un marchand
   */
  loginMerchant: async (email, password) => {
    try {
      const response = await api.post('/auth/login/merchant', {
        email,
        password
      });

      if (response.data.success) {
        await AsyncStorage.setItem('userToken', response.data.data.token);
        await AsyncStorage.setItem('userData', JSON.stringify(response.data.data.merchant));
        await AsyncStorage.setItem('userType', 'merchant');
      }

      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Erreur réseau' };
    }
  },

  /**
   * Récupérer le profil de l'utilisateur connecté
   */
  getProfile: async () => {
    try {
      const response = await api.get('/auth/me');

      if (response.data.success) {
        // Mettre à jour les données locales
        await AsyncStorage.setItem('userData', JSON.stringify(response.data.data.user));
      }

      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Erreur réseau' };
    }
  },

  /**
   * Déconnexion
   */
  logout: async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userData');
    await AsyncStorage.removeItem('userType');
  },

  /**
   * Vérifier si l'utilisateur est connecté
   */
  isAuthenticated: async () => {
    const token = await AsyncStorage.getItem('userToken');
    return !!token;
  },

  /**
   * Récupérer le token
   */
  getToken: async () => {
    return await AsyncStorage.getItem('userToken');
  },

  /**
   * Récupérer les données utilisateur
   */
  getUserData: async () => {
    const userData = await AsyncStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
  }
};

/**
 * Exemple d'utilisation dans un composant React Native
 */

// --- LoginScreen.js ---
/*
import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { authService } from '../services/authService';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const response = await authService.loginUser(email, password);

      if (response.success) {
        Alert.alert('Succès', 'Connexion réussie!');
        navigation.navigate('Home');
      }
    } catch (error) {
      Alert.alert('Erreur', error.message || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button
        title={loading ? 'Connexion...' : 'Se connecter'}
        onPress={handleLogin}
        disabled={loading}
      />
    </View>
  );
}
*/

// --- RegisterScreen.js ---
/*
import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { authService } from '../services/authService';

export default function RegisterScreen({ navigation }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    try {
      setLoading(true);
      const response = await authService.registerUser(formData);

      if (response.success) {
        Alert.alert('Succès', 'Compte créé avec succès!');
        navigation.navigate('Home');
      }
    } catch (error) {
      Alert.alert('Erreur', error.message || 'Erreur d\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TextInput
        placeholder="Prénom"
        value={formData.first_name}
        onChangeText={(text) => setFormData({...formData, first_name: text})}
      />
      <TextInput
        placeholder="Nom"
        value={formData.last_name}
        onChangeText={(text) => setFormData({...formData, last_name: text})}
      />
      <TextInput
        placeholder="Email"
        value={formData.email}
        onChangeText={(text) => setFormData({...formData, email: text})}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Téléphone"
        value={formData.phone}
        onChangeText={(text) => setFormData({...formData, phone: text})}
        keyboardType="phone-pad"
      />
      <TextInput
        placeholder="Mot de passe"
        value={formData.password}
        onChangeText={(text) => setFormData({...formData, password: text})}
        secureTextEntry
      />
      <Button
        title={loading ? 'Inscription...' : 'S\'inscrire'}
        onPress={handleRegister}
        disabled={loading}
      />
    </View>
  );
}
*/

export default api;
