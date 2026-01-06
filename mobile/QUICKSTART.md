# 🚀 Guide de Démarrage Rapide - ShopLens Mobile

## Installation en 5 Minutes

### 1. Prérequis

Assurez-vous d'avoir:
- ✅ Node.js v20+ installé
- ✅ npm ou yarn
- ✅ Backend ShopLens lancé (`cd backend && npm run dev`)

### 2. Installation

```bash
cd mobile
npm install
```

### 3. Configuration de l'API

⚠️ **IMPORTANT:** Vous devez configurer l'URL de votre API!

Éditez `src/constants/config.js`:

```javascript
export const API_BASE_URL = __DEV__
  ? 'http://192.168.1.XXX:3000/api' // ⚠️ Remplacez XXX par votre IP!
  : 'https://api.shoplens.com/api';
```

**Trouver votre IP locale:**

**Windows:**
```bash
ipconfig
# Cherchez "Adresse IPv4" (ex: 192.168.1.100)
```

**macOS/Linux:**
```bash
ifconfig | grep "inet "
# ou
ip addr show
```

**Pourquoi pas localhost?**
- Expo tourne sur votre téléphone/émulateur
- `localhost` pointe vers l'appareil, pas votre PC
- Utilisez l'IP de votre machine sur le réseau local

### 4. Lancer l'Application

```bash
npm start
```

### 5. Ouvrir sur un Appareil

Trois options:

**Option A: Téléphone (Recommandé)**
1. Installez "Expo Go" depuis l'App Store/Play Store
2. Scannez le QR code affiché dans le terminal
3. L'app se lance automatiquement

**Option B: Émulateur Android**
```bash
# Appuyez sur 'a' dans le terminal
```

**Option C: Simulateur iOS (macOS uniquement)**
```bash
# Appuyez sur 'i' dans le terminal
```

## 🧪 Premier Test

### Test de Connexion Rapide

1. **Backend lancé?**
```bash
# Dans un autre terminal
cd backend
npm run dev
# Doit afficher: ✅ Serveur démarré sur http://localhost:3000
```

2. **Créer un compte de test**

Sur l'app mobile:
- Cliquez sur "S'inscrire"
- Sélectionnez "Utilisateur"
- Remplissez:
  - Email: `test@example.com`
  - Mot de passe: `password123`
  - Prénom: `Jean`
  - Nom: `Dupont`
- Cliquez sur "S'inscrire"

3. **Vous devriez voir l'écran de profil** ✅

### Test de Déconnexion/Reconnexion

1. Sur l'écran de profil, cliquez "Déconnexion"
2. Vous revenez à l'écran de connexion
3. Reconnectez-vous avec les mêmes identifiants
4. Vous voyez à nouveau le profil ✅

## ❌ Problèmes Courants

### Erreur "Network request failed"

**Cause:** L'app ne peut pas atteindre le backend

**Solutions:**
1. ✅ Backend lancé? (`cd backend && npm run dev`)
2. ✅ Bonne IP dans `config.js`?
3. ✅ Même réseau WiFi? (téléphone + PC)
4. ✅ Firewall désactivé ou port 3000 autorisé?

**Test rapide:**
```bash
# Sur votre téléphone, ouvrez le navigateur et allez à:
http://VOTRE_IP:3000/api/auth/me
# Devrait afficher: {"success":false,"message":"Token non fourni"}
```

### Erreur "Unable to resolve module"

**Solution:**
```bash
# Nettoyer le cache
npm start -- --clear
# ou
expo start -c
```

### Backend répond "CORS error"

**Vérifiez le backend `.env`:**
```env
ALLOWED_ORIGINS=http://localhost:19006,http://localhost:19000,http://localhost:3000
```

Ajoutez votre IP si nécessaire:
```env
ALLOWED_ORIGINS=http://localhost:19006,http://192.168.1.100:19006
```

### "Token expiré" lors de la connexion

**Solution:**
- Les tokens JWT expirent après 7 jours
- Reconnectez-vous simplement

## 📱 Écrans Disponibles

### 1. Connexion (LoginScreen)
- Sélection utilisateur/marchand
- Email + mot de passe
- Lien vers inscription
- Lien mot de passe oublié

### 2. Inscription (RegisterScreen)
- Sélection utilisateur/marchand
- Formulaire adapté au type
- Validation des champs
- Création de compte instantanée

### 3. Mot de passe oublié (ForgotPasswordScreen)
- Envoi email de réinitialisation
- Support utilisateur/marchand

### 4. Profil (ProfileScreen)
- Affichage des informations
- Modification du profil
- Bouton de déconnexion

## 🎯 Flux Complets à Tester

### Flux 1: Inscription → Profil → Déconnexion
1. Lancez l'app (écran de connexion)
2. Cliquez "S'inscrire"
3. Remplissez le formulaire
4. Cliquez "S'inscrire"
5. ✅ Écran de profil affiché
6. Cliquez "Déconnexion"
7. ✅ Retour à l'écran de connexion

### Flux 2: Connexion → Modification Profil
1. Connectez-vous
2. Sur l'écran de profil, cliquez "Modifier le profil"
3. Changez le prénom/nom
4. Cliquez "Sauvegarder"
5. ✅ Message "Profil mis à jour avec succès"
6. ✅ Nouvelles infos affichées

### Flux 3: Mot de Passe Oublié
1. Sur l'écran de connexion, cliquez "Mot de passe oublié?"
2. Entrez votre email
3. Cliquez "Envoyer"
4. ✅ Message "Email envoyé"
5. Vérifiez les logs du backend pour voir l'email (Ethereal)

## 🔍 Déboguer

### Afficher les logs

**Terminal Metro:**
```bash
# Les console.log() apparaissent ici automatiquement
```

**React Native Debugger:**
1. Installez React Native Debugger
2. Dans l'app, secouez l'appareil
3. Sélectionnez "Debug"

**Chrome DevTools:**
1. Dans l'app, secouez l'appareil
2. Sélectionnez "Debug"
3. Ouvrez Chrome à `http://localhost:19000/debugger-ui`

### Vérifier AsyncStorage

Dans votre code, ajoutez temporairement:
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Voir toutes les données stockées
AsyncStorage.getAllKeys().then(keys => {
  AsyncStorage.multiGet(keys).then(data => {
    console.log('AsyncStorage:', data);
  });
});
```

### Nettoyer AsyncStorage

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Tout supprimer
AsyncStorage.clear().then(() => {
  console.log('AsyncStorage cleared');
});
```

## 📚 Prochaines Étapes

Une fois l'authentification fonctionnelle:

1. **Testez tous les flux** (inscription, connexion, profil, déconnexion)
2. **Testez utilisateur ET marchand** (différents formulaires)
3. **Vérifiez la persistance** (fermez l'app, rouvrez → toujours connecté)
4. **Prêt pour les prochaines fonctionnalités!**

## 🎉 Checklist de Succès

Avant de passer aux prochaines fonctionnalités:

- [ ] Backend démarre sans erreur
- [ ] Mobile démarre sans erreur
- [ ] Inscription utilisateur fonctionne
- [ ] Inscription marchand fonctionne
- [ ] Connexion utilisateur fonctionne
- [ ] Connexion marchand fonctionne
- [ ] Modification profil fonctionne
- [ ] Déconnexion fonctionne
- [ ] Mot de passe oublié envoie l'email
- [ ] Token persiste (fermer/rouvrir l'app)

## 💡 Astuces

**Recharger l'app rapidement:**
- iOS: Cmd + R
- Android: Double R

**Ouvrir le menu de debug:**
- iOS: Cmd + D
- Android: Cmd + M (ou secouez l'appareil)

**Activer Fast Refresh:**
- Activé par défaut
- L'app se recharge automatiquement quand vous sauvegardez un fichier

**Développer sur plusieurs appareils:**
- L'app fonctionne sur téléphone, émulateur et web simultanément
- Tous partagent le même serveur de développement

---

**🚀 Vous êtes prêt! Lancez `npm start` et testez l'authentification!**
