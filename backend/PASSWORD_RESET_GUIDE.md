# Guide de Réinitialisation de Mot de Passe - ShopLens

## 📧 Fonctionnalité Mot de Passe Oublié

Cette fonctionnalité permet aux utilisateurs et marchands de réinitialiser leur mot de passe de manière sécurisée via email.

---

## 🎯 Endpoints Implémentés

### 1. Demande de Réinitialisation

**Endpoint:** `POST /api/auth/forgot-password`

**Description:** Génère un token de réinitialisation et envoie un email

**Body:**
```json
{
  "email": "user@example.com",
  "user_type": "user"  // "user" ou "merchant"
}
```

**Réponse Success:** `200 OK`
```json
{
  "success": true,
  "message": "Un email de réinitialisation a été envoyé",
  "token": "abc123..."  // Uniquement en développement
}
```

**Cas d'erreur:**
- `400` - Email ou user_type invalide
- `403` - Compte désactivé
- `500` - Erreur serveur

**Sécurité:**
- Retourne toujours succès même si l'email n'existe pas (évite l'énumération)
- Token valide 1 heure
- Anciens tokens automatiquement invalidés

### 2. Réinitialisation du Mot de Passe

**Endpoint:** `POST /api/auth/reset-password`

**Description:** Réinitialise le mot de passe avec un token valide

**Body:**
```json
{
  "token": "abc123def456...",  // Token de 64 caractères hexadécimal
  "password": "NewPassword123"  // Min 6 chars, 1 maj, 1 min, 1 chiffre
}
```

**Réponse Success:** `200 OK`
```json
{
  "success": true,
  "message": "Mot de passe réinitialisé avec succès"
}
```

**Cas d'erreur:**
- `400` - Token invalide, expiré ou format incorrect
- `404` - Utilisateur non trouvé
- `500` - Erreur serveur

**Fonctionnement:**
1. Valide le token (existence, non-utilisé, non-expiré)
2. Met à jour le mot de passe (hashage automatique)
3. Marque le token comme utilisé
4. Envoie un email de confirmation

---

## 🗄️ Modèle PasswordReset

**Table:** `password_resets`

| Champ | Type | Description |
|-------|------|-------------|
| id | INTEGER | Clé primaire |
| email | STRING(255) | Email de l'utilisateur |
| token | STRING(255) | Token unique (64 chars hex) |
| user_type | ENUM | 'user' ou 'merchant' |
| expires_at | DATE | Date d'expiration (1h) |
| used | BOOLEAN | Token déjà utilisé? |
| created_at | DATE | Date de création |
| updated_at | DATE | Date de MAJ |

**Index:**
- email
- token (unique)
- expires_at

**Méthodes statiques:**
- `generateToken()` - Génère un token sécurisé
- `createToken(email, userType)` - Crée un nouveau token
- `validateToken(token)` - Valide un token
- `markAsUsed(token)` - Marque comme utilisé
- `cleanup()` - Nettoie les tokens expirés

---

## 📧 Service Email (nodemailer)

**Fichier:** `services/emailService.js`

### Configuration

**Développement:**
- Utilise Ethereal Email (faux SMTP)
- Emails disponibles sur https://ethereal.email
- Pas d'envoi réel

**Production:**
- Configure un vrai service SMTP
- Exemples: Gmail, SendGrid, Mailgun, AWS SES

### Emails Envoyés

#### 1. Email de Réinitialisation
- Template HTML professionnel
- Bouton cliquable
- Lien direct avec token
- Avertissements de sécurité
- Validité 1 heure
- Token visible pour copier-coller

#### 2. Email de Confirmation
- Confirmation du changement
- Date/heure de modification
- Alerte si action suspecte

---

## 🔧 Configuration SMTP

### Variables d'Environnement

Dans `.env`:

```env
# Email Configuration
EMAIL_HOST=smtp.ethereal.email
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASSWORD=your_email_password
EMAIL_FROM=noreply@shoplens.com
EMAIL_SERVICE=gmail

# Application
APP_NAME=ShopLens
FRONTEND_URL=http://localhost:19006
```

### Configuration Gmail (Production)

1. **Activer l'authentification 2 facteurs**
2. **Créer un mot de passe d'application**
   - Compte Google → Sécurité → Mots de passe des applications
3. **Configurer .env:**
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=your-gmail@gmail.com
```

### Configuration SendGrid (Recommandé pour Production)

```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASSWORD=your_sendgrid_api_key
EMAIL_FROM=noreply@yourdomain.com
```

---

## 🧪 Tests

### Test avec cURL

#### 1. Demander une réinitialisation
```bash
curl -X POST http://localhost:3000/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "user_type": "user"
  }'
```

**Réponse (dev):**
```json
{
  "success": true,
  "message": "Un email de réinitialisation a été envoyé",
  "token": "abc123def456..."
}
```

#### 2. Réinitialiser le mot de passe
```bash
curl -X POST http://localhost:3000/api/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "token": "abc123def456...",
    "password": "NewPassword123"
  }'
```

### Test avec Postman

Collection mise à jour avec:
- Forgot Password User
- Forgot Password Merchant
- Reset Password
- Tests automatiques de validation

---

## 🔒 Sécurité

### Mesures Implémentées

1. **Token Sécurisé**
   - Généré avec crypto.randomBytes (32 bytes)
   - 64 caractères hexadécimaux
   - Unique en base de données

2. **Expiration**
   - Valide 1 heure uniquement
   - Nettoyage automatique des tokens expirés

3. **Usage Unique**
   - Token marqué comme "used" après utilisation
   - Impossible de réutiliser

4. **Invalidation Automatique**
   - Anciens tokens invalidés lors de nouvelle demande
   - Un seul token actif par utilisateur

5. **Protection Énumération**
   - Retourne toujours succès même si email inexistant
   - Empêche de découvrir les emails enregistrés

6. **Validation Mot de Passe**
   - Minimum 6 caractères
   - Au moins 1 majuscule
   - Au moins 1 minuscule
   - Au moins 1 chiffre

7. **Emails de Confirmation**
   - Alerte l'utilisateur du changement
   - Permet de détecter un accès non autorisé

### Recommandations Supplémentaires

- [ ] Rate limiting sur `/forgot-password` (max 3/heure)
- [ ] CAPTCHA sur le formulaire frontend
- [ ] Log des tentatives de réinitialisation
- [ ] Notification si trop de tentatives
- [ ] Blacklist d'emails après abus

---

## 🎨 Templates Email

### Caractéristiques

- **Design responsive** - S'adapte mobile/desktop
- **Bouton CTA** - Call-to-action cliquable
- **Fallback texte** - Lien copiable si bouton ne marche pas
- **Avertissements** - Instructions de sécurité
- **Branding** - Logo et couleurs ShopLens
- **Footer** - Copyright et infos légales

### Personnalisation

Éditer `services/emailService.js`:
- Modifier les couleurs (#4CAF50)
- Changer le template HTML
- Ajouter un logo
- Personnaliser les messages

---

## 🔄 Workflow Complet

### Côté Utilisateur

1. **Oubli du mot de passe**
   - Clique sur "Mot de passe oublié"
   - Entre son email
   - Sélectionne le type (user/merchant)

2. **Réception email**
   - Reçoit email avec lien
   - Clique sur le bouton
   - Redirigé vers page de réinitialisation

3. **Nouveau mot de passe**
   - Entre nouveau mot de passe
   - Confirme le mot de passe
   - Soumet le formulaire

4. **Confirmation**
   - Reçoit email de confirmation
   - Peut se connecter avec nouveau mot de passe

### Côté Backend

1. **POST /forgot-password**
   - Vérifie email existe
   - Génère token unique
   - Envoie email
   - Retourne succès

2. **Email envoyé**
   - Template HTML
   - Lien avec token
   - Expire dans 1h

3. **POST /reset-password**
   - Valide token
   - Hash nouveau mot de passe
   - Met à jour BDD
   - Marque token utilisé
   - Envoie confirmation

---

## 📱 Intégration Frontend (React Native)

### Service API

```javascript
// services/authService.js

export const forgotPassword = async (email, userType) => {
  try {
    const response = await api.post('/auth/forgot-password', {
      email,
      user_type: userType
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const resetPassword = async (token, password) => {
  try {
    const response = await api.post('/auth/reset-password', {
      token,
      password
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
```

### Écran Forgot Password

```jsx
// screens/ForgotPasswordScreen.js

import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { forgotPassword } from '../services/authService';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await forgotPassword(email, 'user');
      Alert.alert(
        'Email envoyé',
        'Vérifiez votre boîte mail pour réinitialiser votre mot de passe'
      );
    } catch (error) {
      Alert.alert('Erreur', error.message);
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
        keyboardType="email-address"
      />
      <Button
        title={loading ? 'Envoi...' : 'Envoyer'}
        onPress={handleSubmit}
        disabled={loading}
      />
    </View>
  );
}
```

---

## 📊 Statistiques

### Ce qui a été ajouté

**Fichiers créés:**
- `models/PasswordReset.js` - Modèle de tokens
- `services/emailService.js` - Service d'envoi d'emails
- `PASSWORD_RESET_GUIDE.md` - Cette documentation

**Fichiers modifiés:**
- `controllers/authController.js` - +2 fonctions
- `middlewares/validators.js` - +2 validators
- `routes/auth.js` - +2 routes
- `models/index.js` - +PasswordReset
- `.env` / `.env.example` - Variables email

**Dépendances:**
- nodemailer (267 packages)

**Nouveaux endpoints:**
- POST `/api/auth/forgot-password`
- POST `/api/auth/reset-password`

---

## ✅ Checklist de Déploiement

Avant de déployer en production:

- [ ] Configurer un vrai service SMTP (Gmail/SendGrid)
- [ ] Générer des credentials email
- [ ] Mettre à jour EMAIL_* dans .env production
- [ ] Tester l'envoi d'emails réels
- [ ] Configurer FRONTEND_URL correct
- [ ] Implémenter rate limiting
- [ ] Ajouter CAPTCHA si besoin
- [ ] Tester le workflow complet
- [ ] Documenter pour l'équipe
- [ ] Former le support client

---

## 🎉 Système de Réinitialisation 100% Fonctionnel!

Toutes les fonctionnalités P0 et P1 du MVP sont maintenant implémentées.
