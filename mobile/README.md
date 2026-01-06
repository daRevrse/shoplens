# ShopLens Mobile - Application React Native

Application mobile de ShopLens développée avec React Native et Expo.

## 🚀 Fonctionnalités Implémentées

### Module d'Authentification ✅

- **Inscription**
  - Inscription utilisateur (prénom, nom, email, mot de passe)
  - Inscription marchand (nom entreprise, type, adresse, téléphone, etc.)
  - Validation des champs
  - Gestion des erreurs

- **Connexion**
  - Connexion utilisateur
  - Connexion marchand
  - Sélecteur de type d'utilisateur
  - Gestion du token JWT
  - Stockage sécurisé avec AsyncStorage

- **Profil**
  - Affichage des informations du profil
  - Modification du profil (utilisateur/marchand)
  - Déconnexion sécurisée

- **Mot de passe oublié**
  - Demande de réinitialisation par email
  - Support utilisateur et marchand

## 📁 Structure du Projet

```
mobile/
├── src/
│   ├── constants/
│   │   └── config.js              # Configuration (API URL, storage keys)
│   ├── context/
│   │   └── AuthContext.js         # Contexte d'authentification global
│   ├── navigation/
│   │   └── AppNavigator.js        # Navigation principale
│   ├── screens/
│   │   ├── LoginScreen.js         # Écran de connexion
│   │   ├── RegisterScreen.js      # Écran d'inscription
│   │   ├── ForgotPasswordScreen.js # Écran mot de passe oublié
│   │   └── ProfileScreen.js       # Écran de profil
│   ├── services/
│   │   ├── api.js                 # Instance Axios configurée
│   │   └── authService.js         # Service d'authentification
│   ├── components/                # Composants réutilisables (à venir)
│   └── utils/                     # Utilitaires (à venir)
├── App.js                         # Point d'entrée
└── package.json                   # Dépendances
```

## 🛠️ Installation

### Prérequis

- Node.js (v20+)
- npm ou yarn
- Expo CLI (`npm install -g expo-cli`)
- Backend ShopLens lancé sur `http://localhost:3000`

### Étapes d'installation

1. **Installer les dépendances**
```bash
cd mobile
npm install
```

2. **Configurer l'URL de l'API**

Éditez `src/constants/config.js` et remplacez l'IP par celle de votre machine:

```javascript
export const API_BASE_URL = __DEV__
  ? 'http://192.168.1.100:3000/api' // ⚠️ Remplacez par votre IP locale!
  : 'https://api.shoplens.com/api';
```

**Important:** N'utilisez pas `localhost` ou `127.0.0.1` avec Expo, car cela pointe vers l'appareil/émulateur, pas votre machine!

Pour trouver votre IP locale:
- **Windows:** `ipconfig` (cherchez "Adresse IPv4")
- **macOS/Linux:** `ifconfig` ou `ip addr show`

3. **Démarrer l'application**
```bash
npm start
# ou
expo start
```

4. **Lancer sur un appareil**
- **Android:** Appuyez sur `a` ou scannez le QR code avec l'app Expo Go
- **iOS:** Appuyez sur `i` ou scannez le QR code avec l'app Expo Go
- **Web:** Appuyez sur `w`

## 🔧 Configuration

### Variables de Configuration

Fichier: `src/constants/config.js`

```javascript
// URL de l'API backend
export const API_BASE_URL = 'http://YOUR_IP:3000/api';

// Timeout des requêtes API (ms)
export const API_TIMEOUT = 30000;

// Clés AsyncStorage
export const STORAGE_KEYS = {
  AUTH_TOKEN: '@shoplens_auth_token',
  USER_DATA: '@shoplens_user_data',
  USER_TYPE: '@shoplens_user_type',
};
```

## 📱 Utilisation

### Flux d'Authentification

#### Inscription
1. Lancez l'application
2. Cliquez sur "S'inscrire"
3. Sélectionnez le type (Utilisateur ou Marchand)
4. Remplissez le formulaire
5. Cliquez sur "S'inscrire"
6. Vous êtes automatiquement connecté

#### Connexion
1. Lancez l'application
2. Sélectionnez le type (Utilisateur ou Marchand)
3. Entrez email et mot de passe
4. Cliquez sur "Se connecter"

#### Profil
1. Une fois connecté, vous accédez à l'écran de profil
2. Cliquez sur "Modifier le profil" pour éditer vos informations
3. Cliquez sur "Sauvegarder" pour enregistrer les modifications

#### Déconnexion
1. Sur l'écran de profil
2. Cliquez sur "Déconnexion"
3. Confirmez la déconnexion

### Tester avec des Comptes

**Utilisateur de test:**
```
Email: testuser@example.com
Password: password123
Type: Utilisateur
```

**Marchand de test:**
```
Email: testmerchant@example.com
Password: password123
Type: Marchand
```

## 🔒 Sécurité

### Fonctionnalités Implémentées

- **JWT Token:** Stockage sécurisé dans AsyncStorage
- **Intercepteurs Axios:** Ajout automatique du token aux requêtes
- **Gestion 401:** Déconnexion automatique si token expiré
- **Validation:** Validation côté client avant envoi API
- **Blacklist:** Les tokens sont révoqués côté serveur lors de la déconnexion

### Données Stockées

L'application stocke localement:
- Token JWT (`@shoplens_auth_token`)
- Données utilisateur (`@shoplens_user_data`)
- Type d'utilisateur (`@shoplens_user_type`)

Ces données sont automatiquement supprimées lors de la déconnexion.

## 🎨 Interface

### Design System

**Couleurs:**
- Primaire: `#4CAF50` (Vert)
- Danger: `#f44336` (Rouge)
- Fond: `#f5f5f5` (Gris clair)
- Texte: `#333` (Gris foncé)

**Composants:**
- Formulaires avec bordures arrondies
- Boutons avec états (actif, désactivé, chargement)
- Design responsive adapté mobile
- Keyboard aware scroll views

## 📡 API Endpoints Utilisés

L'application consomme les endpoints suivants du backend:

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/auth/register/user` | Inscription utilisateur |
| POST | `/auth/register/merchant` | Inscription marchand |
| POST | `/auth/login/user` | Connexion utilisateur |
| POST | `/auth/login/merchant` | Connexion marchand |
| GET | `/auth/me` | Récupérer profil |
| PUT | `/auth/user/profile` | Mise à jour profil user |
| PUT | `/auth/merchant/profile` | Mise à jour profil merchant |
| POST | `/auth/logout` | Déconnexion |
| POST | `/auth/forgot-password` | Mot de passe oublié |

## 🧪 Tests

### Tester l'Application

1. **Lancer le backend**
```bash
cd backend
npm run dev
```

2. **Lancer le mobile**
```bash
cd mobile
npm start
```

3. **Tester les flux**
- Inscription utilisateur/marchand
- Connexion
- Modification du profil
- Déconnexion
- Mot de passe oublié

### Déboguer

- **React Native Debugger:** Installez React Native Debugger
- **Console logs:** Visibles dans le terminal Metro
- **Network:** Utilisez React Native Debugger ou Flipper
- **Redux DevTools:** À venir

## 🚧 Prochaines Fonctionnalités

### À Développer

- [ ] **Écran d'accueil:** Dashboard après connexion
- [ ] **Recherche par image:** Capture photo et reconnaissance
- [ ] **Résultats de recherche:** Liste des produits trouvés
- [ ] **Détails produit:** Informations complètes
- [ ] **Favoris:** Sauvegarde des produits favoris
- [ ] **Historique:** Historique des recherches
- [ ] **Carte:** Affichage des marchands sur une carte
- [ ] **Notifications:** Push notifications
- [ ] **Upload d'images:** Avatar utilisateur, logo marchand
- [ ] **Permissions:** Caméra, géolocalisation

## 📚 Technologies Utilisées

- **React Native:** Framework mobile
- **Expo:** Plateforme de développement
- **React Navigation:** Navigation
- **Axios:** Requêtes HTTP
- **AsyncStorage:** Stockage local
- **Context API:** Gestion d'état global

## 🐛 Dépannage

### Problèmes Courants

**1. Impossible de se connecter au backend**
- Vérifiez que le backend est lancé (`npm run dev`)
- Vérifiez l'URL de l'API dans `config.js`
- N'utilisez pas `localhost`, utilisez votre IP locale
- Vérifiez que votre appareil et votre PC sont sur le même réseau WiFi

**2. Erreur "Network request failed"**
- Vérifiez la connexion réseau
- Vérifiez que le firewall ne bloque pas le port 3000
- Sur Android, vérifiez les permissions réseau

**3. Token expiré**
- Reconnectez-vous
- Le token JWT expire après 7 jours

**4. Erreur AsyncStorage**
- Nettoyez le cache: `expo start -c`
- Réinstallez l'application

## 📄 Licence

Projet ShopLens - Tous droits réservés

## 👥 Contributeurs

- Développement initial: Claude Code
- Backend API: Node.js/Express

## 📞 Support

Pour toute question ou problème:
1. Vérifiez la documentation du backend: `../backend/README.md`
2. Consultez les logs du backend et du mobile
3. Vérifiez la connexion réseau

---

**Version:** 1.0.0
**Date:** Janvier 2026
**Status:** Module d'authentification ✅ Complet
