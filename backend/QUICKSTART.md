# Guide de Démarrage Rapide - ShopLens Backend

## Étape 1: Installer MySQL

Si MySQL n'est pas déjà installé, téléchargez-le depuis [mysql.com](https://dev.mysql.com/downloads/mysql/)

## Étape 2: Créer la Base de Données

### Option A: Via ligne de commande MySQL
```bash
mysql -u root -p < database-setup.sql
```

### Option B: Via MySQL Workbench ou phpMyAdmin
Exécutez le contenu du fichier `database-setup.sql`

### Option C: Manuellement
```sql
CREATE DATABASE shoplens_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## Étape 3: Configurer les Variables d'Environnement

Le fichier `.env` est déjà créé. **Modifiez uniquement** le mot de passe MySQL:

```env
DB_PASSWORD=votre_mot_de_passe_mysql
```

## Étape 4: Démarrer le Serveur

```bash
# Installation des dépendances (déjà fait normalement)
npm install

# Démarrer en mode développement
npm run dev
```

Vous devriez voir:
```
✅ Connexion à MySQL réussie
✅ Modèles synchronisés
✅ Serveur démarré sur le port 3000
🌍 Environnement: development
📡 URL: http://localhost:3000
```

## Étape 5: Tester l'API

### Test 1: Vérifier que le serveur fonctionne
Ouvrez votre navigateur: `http://localhost:3000`

Vous devriez voir:
```json
{
  "success": true,
  "message": "ShopLens API - Système d'authentification opérationnel",
  "version": "1.0.0"
}
```

### Test 2: Inscription d'un utilisateur

#### Via Postman
1. Importez le fichier `ShopLens-Auth.postman_collection.json`
2. Testez la requête "Register User"

#### Via cURL (Windows PowerShell)
```powershell
$body = @{
    email = "test@example.com"
    password = "password123"
    first_name = "Jean"
    last_name = "Dupont"
    phone = "+33612345678"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register/user" -Method Post -Body $body -ContentType "application/json"
```

#### Via cURL (Linux/Mac)
```bash
curl -X POST http://localhost:3000/api/auth/register/user \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "first_name": "Jean",
    "last_name": "Dupont",
    "phone": "+33612345678"
  }'
```

### Test 3: Connexion

#### PowerShell
```powershell
$body = @{
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login/user" -Method Post -Body $body -ContentType "application/json"
$token = $response.data.token
Write-Host "Token: $token"
```

#### cURL
```bash
curl -X POST http://localhost:3000/api/auth/login/user \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Test 4: Récupérer son profil (route protégée)

#### PowerShell
```powershell
$headers = @{
    Authorization = "Bearer $token"
}
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/me" -Method Get -Headers $headers
```

#### cURL
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

## Vérifier les Tables Créées

Connectez-vous à MySQL:
```bash
mysql -u root -p
```

Puis:
```sql
USE shoplens_db;
SHOW TABLES;

-- Devrait afficher:
-- users
-- merchants

-- Voir la structure des tables
DESCRIBE users;
DESCRIBE merchants;

-- Voir les données
SELECT * FROM users;
SELECT * FROM merchants;
```

## Erreurs Courantes

### Erreur: "Access denied for user"
- Vérifiez le mot de passe dans `.env`
- Vérifiez que MySQL est démarré

### Erreur: "Unknown database 'shoplens_db'"
- Exécutez le fichier `database-setup.sql`

### Erreur: "Port 3000 already in use"
- Changez le PORT dans `.env` (ex: PORT=3001)

### Erreur: "JWT_SECRET is not defined"
- Vérifiez que le fichier `.env` existe et contient JWT_SECRET

## Prochaines Étapes

Une fois le système d'authentification testé, vous pouvez:
1. Développer l'application mobile React Native
2. Ajouter le système de recherche de produits
3. Implémenter l'upload d'images
4. Intégrer Google Vision API

## Support

Pour toute question, consultez:
- [README.md](README.md) - Documentation complète
- Structure du projet dans `backend/`
