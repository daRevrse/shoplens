/**
 * Écran d'inscription
 * Permet aux utilisateurs et marchands de créer un compte
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [userType, setUserType] = useState('user'); // 'user' ou 'merchant'
  const [loading, setLoading] = useState(false);

  // Champs communs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');

  // Champs utilisateur
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  // Champs marchand
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [contactName, setContactName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const handleRegister = async () => {
    // Validation
    if (!email || !password) {
      Alert.alert('Erreur', 'Email et mot de passe sont requis');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    if (userType === 'user') {
      if (!firstName || !lastName) {
        Alert.alert('Erreur', 'Prénom et nom sont requis');
        return;
      }
    } else {
      if (!businessName || !businessType || !contactName || !address || !city || !postalCode || !phone) {
        Alert.alert('Erreur', 'Tous les champs marqués sont requis');
        return;
      }
    }

    try {
      setLoading(true);

      const userData =
        userType === 'user'
          ? {
              email,
              password,
              firstName,
              lastName,
              phone,
            }
          : {
              email,
              password,
              businessName,
              businessType,
              contactName,
              address,
              city,
              postalCode,
              phone,
            };

      await register(userData, userType);
      // La navigation se fera automatiquement via le AuthContext
    } catch (error) {
      Alert.alert(
        'Erreur d\'inscription',
        error.message || 'Une erreur est survenue'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.title}>ShopLens</Text>
          <Text style={styles.subtitle}>Inscription</Text>

          {/* Sélecteur de type d'utilisateur */}
          <View style={styles.typeSelector}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                userType === 'user' && styles.typeButtonActive,
              ]}
              onPress={() => setUserType('user')}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  userType === 'user' && styles.typeButtonTextActive,
                ]}
              >
                Utilisateur
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.typeButton,
                userType === 'merchant' && styles.typeButtonActive,
              ]}
              onPress={() => setUserType('merchant')}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  userType === 'merchant' && styles.typeButtonTextActive,
                ]}
              >
                Marchand
              </Text>
            </TouchableOpacity>
          </View>

          {/* Champs communs */}
          <TextInput
            style={styles.input}
            placeholder="Email *"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            editable={!loading}
          />

          <TextInput
            style={styles.input}
            placeholder="Mot de passe *"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            editable={!loading}
          />

          <TextInput
            style={styles.input}
            placeholder="Confirmer le mot de passe *"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={true}
            editable={!loading}
          />

          <TextInput
            style={styles.input}
            placeholder="Téléphone"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            editable={!loading}
          />

          {/* Champs spécifiques utilisateur */}
          {userType === 'user' && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Prénom *"
                value={firstName}
                onChangeText={setFirstName}
                editable={!loading}
              />

              <TextInput
                style={styles.input}
                placeholder="Nom *"
                value={lastName}
                onChangeText={setLastName}
                editable={!loading}
              />
            </>
          )}

          {/* Champs spécifiques marchand */}
          {userType === 'merchant' && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Nom de l'entreprise *"
                value={businessName}
                onChangeText={setBusinessName}
                editable={!loading}
              />

              <TextInput
                style={styles.input}
                placeholder="Type d'entreprise *"
                value={businessType}
                onChangeText={setBusinessType}
                editable={!loading}
              />

              <TextInput
                style={styles.input}
                placeholder="Nom du contact *"
                value={contactName}
                onChangeText={setContactName}
                editable={!loading}
              />

              <TextInput
                style={styles.input}
                placeholder="Adresse *"
                value={address}
                onChangeText={setAddress}
                editable={!loading}
              />

              <TextInput
                style={styles.input}
                placeholder="Ville *"
                value={city}
                onChangeText={setCity}
                editable={!loading}
              />

              <TextInput
                style={styles.input}
                placeholder="Code postal *"
                value={postalCode}
                onChangeText={setPostalCode}
                keyboardType="numeric"
                editable={!loading}
              />
            </>
          )}

          {/* Bouton d'inscription */}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>S'inscrire</Text>
            )}
          </TouchableOpacity>

          {/* Lien vers la connexion */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Déjà un compte? </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Login')}
              disabled={loading}
            >
              <Text style={styles.link}>Se connecter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 20,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#4CAF50',
  },
  typeButtonText: {
    fontSize: 16,
    color: '#666',
  },
  typeButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: '#a5d6a7',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
  },
  link: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
});
