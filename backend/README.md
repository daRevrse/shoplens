# ShopLens Backend - Système d'Authentification

API REST pour l'authentification des utilisateurs et marchands de l'application ShopLens.

## Installation

### Prérequis
- Node.js (v16 ou supérieur)
- MySQL (v8 ou supérieur)
- npm ou yarn

### Étapes d'installation

1. **Créer la base de données MySQL**
```sql
CREATE DATABASE shoplens_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. **Configurer les variables d'environnement**
```bash
cp .env.example .env
```

Modifiez le fichier `.env` avec vos informations :
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=shoplens_db
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
JWT_SECRET=votre_secret_jwt_unique
```

3. **Installer les dépendances**
```bash
npm install
```

4. **Démarrer le serveur**
```bash
# Mode développement avec auto-reload
npm run dev

# Mode production
npm start
```

Le serveur démarre sur `http://localhost:3000`

## Structure du Projet

```
backend/
├── config/
│   └── database.js          # Configuration Sequelize
├── controllers/
│   └── authController.js    # Logique d'authentification
├── middlewares/
│   ├── authenticate.js      # Middleware JWT
│   └── validators.js        # Validation des inputs
├── models/
│   ├── User.js             # Modèle utilisateur mobile
│   ├── Merchant.js         # Modèle marchand
│   └── index.js            # Index des modèles
├── routes/
│   └── auth.js             # Routes d'authentification
├── uploads/                # Dossier pour les fichiers uploadés
├── .env.example            # Template des variables d'environnement
├── .gitignore
├── package.json
└── server.js               # Point d'entrée de l'application
```

## API Endpoints

### Utilisateurs Mobiles

#### Inscription
```http
POST /api/auth/register/user
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "first_name": "Jean",
  "last_name": "Dupont",
  "phone": "+33612345678"
}
```

**Réponse:**
```json
{
  "success": true,
  "message": "Utilisateur créé avec succès",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "first_name": "Jean",
      "last_name": "Dupont",
      "phone": "+33612345678",
      "is_active": true,
      "created_at": "2024-01-15T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Connexion
```http
POST /api/auth/login/user
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Marchands

#### Inscription
```http
POST /api/auth/register/merchant
Content-Type: application/json

{
  "email": "merchant@example.com",
  "password": "password123",
  "business_name": "Ma Boutique",
  "contact_name": "Marie Martin",
  "phone": "+33612345678",
  "address": "123 Rue de la Paix",
  "city": "Paris",
  "postal_code": "75001",
  "country": "France",
  "latitude": 48.8566,
  "longitude": 2.3522,
  "description": "Description de ma boutique",
  "website_url": "https://maboutique.fr"
}
```

#### Connexion
```http
POST /api/auth/login/merchant
Content-Type: application/json

{
  "email": "merchant@example.com",
  "password": "password123"
}
```

### Routes Protégées

#### Récupérer le profil
```http
GET /api/auth/me
Authorization: Bearer <token>
```

**Réponse:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "first_name": "Jean",
      "last_name": "Dupont"
    },
    "type": "user"
  }
}
```

## Tests avec cURL

### Inscription utilisateur
```bash
curl -X POST http://localhost:3000/api/auth/register/user \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "first_name": "Test",
    "last_name": "User",
    "phone": "+33612345678"
  }'
```

### Connexion utilisateur
```bash
curl -X POST http://localhost:3000/api/auth/login/user \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Récupérer le profil (avec token)
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer VOTRE_TOKEN_JWT"
```

## Modèles de Données

### User (Utilisateurs Mobiles)
- `id` - Integer (PK, Auto-increment)
- `email` - String (Unique, Required)
- `password` - String (Hashed, Required)
- `first_name` - String (Required)
- `last_name` - String (Required)
- `phone` - String (Optional)
- `avatar_url` - String (Optional)
- `is_active` - Boolean (Default: true)
- `last_login` - DateTime (Nullable)
- `created_at` - DateTime
- `updated_at` - DateTime

### Merchant (Marchands)
- `id` - Integer (PK, Auto-increment)
- `email` - String (Unique, Required)
- `password` - String (Hashed, Required)
- `business_name` - String (Required)
- `contact_name` - String (Required)
- `phone` - String (Required)
- `address` - String (Required)
- `city` - String (Required)
- `postal_code` - String (Required)
- `country` - String (Default: 'France')
- `latitude` - Decimal (Optional)
- `longitude` - Decimal (Optional)
- `description` - Text (Optional)
- `website_url` - String (Optional)
- `logo_url` - String (Optional)
- `is_verified` - Boolean (Default: false)
- `is_active` - Boolean (Default: true)
- `last_login` - DateTime (Nullable)
- `created_at` - DateTime
- `updated_at` - DateTime

## Sécurité

- Mots de passe hashés avec bcrypt (10 rounds)
- Tokens JWT avec expiration (7 jours par défaut)
- Validation des inputs avec express-validator
- Protection CORS configurée
- Headers de sécurité avec Helmet
- Sequelize protège contre les injections SQL

## Codes de Réponse HTTP

- `200` - OK
- `201` - Created
- `400` - Bad Request (erreurs de validation)
- `401` - Unauthorized (token invalide/manquant)
- `403` - Forbidden (compte désactivé)
- `404` - Not Found
- `500` - Internal Server Error

## Prochaines Étapes

- [ ] Ajouter un système de reset de mot de passe
- [ ] Implémenter un rate limiting
- [ ] Ajouter l'upload d'avatar/logo
- [ ] Créer les migrations Sequelize
- [ ] Ajouter des tests unitaires
- [ ] Implémenter le refresh token
- [ ] Ajouter la vérification par email
