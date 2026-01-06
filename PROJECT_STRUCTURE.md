# Structure du Projet ShopLens

## Vue d'ensemble

```
shoplens/
│
├── backend/                                    # API Node.js/Express
│   ├── config/                                # Configuration
│   │   └── database.js                        # Connexion MySQL + Sequelize
│   │
│   ├── controllers/                           # Logique métier
│   │   └── authController.js                  # Authentification (5 endpoints)
│   │
│   ├── middlewares/                           # Middlewares
│   │   ├── authenticate.js                    # JWT + autorisation
│   │   └── validators.js                      # Validation inputs
│   │
│   ├── models/                                # Modèles Sequelize
│   │   ├── User.js                            # Utilisateur mobile
│   │   ├── Merchant.js                        # Commerçant
│   │   └── index.js                           # Index des modèles
│   │
│   ├── routes/                                # Routes Express
│   │   └── auth.js                            # Routes authentification
│   │
│   ├── examples/                              # Exemples d'intégration
│   │   └── react-native-integration.js        # Service auth React Native
│   │
│   ├── uploads/                               # Fichiers uploadés
│   │   └── .gitkeep
│   │
│   ├── node_modules/                          # Dépendances (266 packages)
│   │
│   ├── server.js                              # Point d'entrée Express
│   ├── test-api.js                            # Tests automatisés
│   ├── database-setup.sql                     # Script création BDD
│   │
│   ├── package.json                           # Dépendances + scripts
│   ├── package-lock.json
│   │
│   ├── .env                                   # Variables d'environnement
│   ├── .env.example                           # Template
│   ├── .gitignore
│   │
│   ├── README.md                              # Documentation complète API
│   ├── QUICKSTART.md                          # Guide démarrage rapide
│   └── ShopLens-Auth.postman_collection.json  # Collection Postman
│
├── mobile/                                    # Application React Native (À VENIR)
│   ├── src/
│   │   ├── screens/                          # Écrans
│   │   ├── components/                       # Composants réutilisables
│   │   ├── navigation/                       # React Navigation
│   │   ├── services/                         # Services API
│   │   ├── utils/                            # Utilitaires
│   │   └── assets/                           # Images, fonts
│   ├── package.json
│   └── app.json
│
├── README.md                                  # Documentation projet global
├── IMPLEMENTATION_SUMMARY.md                  # Résumé implémentation
├── PROJECT_STRUCTURE.md                       # Ce fichier
├── mvp_fonctionnalites.xlsx                   # Spécifications fonctionnelles
└── prompt_claude_code.md                      # Prompt initial
```

## Détails des Fichiers Backend

### Configuration (`config/`)
| Fichier | Description | Lignes |
|---------|-------------|--------|
| `database.js` | Configuration Sequelize + MySQL, pool de connexions, test connexion | ~40 |

### Controllers (`controllers/`)
| Fichier | Description | Lignes |
|---------|-------------|--------|
| `authController.js` | 5 endpoints: registerUser, registerMerchant, loginUser, loginMerchant, getMe | ~330 |

### Middlewares (`middlewares/`)
| Fichier | Description | Lignes |
|---------|-------------|--------|
| `authenticate.js` | Middleware JWT (vérification token, autorisation user/merchant) | ~105 |
| `validators.js` | Validations express-validator pour inscription/connexion | ~75 |

### Modèles (`models/`)
| Fichier | Description | Lignes |
|---------|-------------|--------|
| `User.js` | Modèle utilisateur mobile (10 champs + hooks bcrypt) | ~110 |
| `Merchant.js` | Modèle marchand (19 champs + hooks bcrypt + géoloc) | ~145 |
| `index.js` | Export central des modèles + fonction sync | ~30 |

### Routes (`routes/`)
| Fichier | Description | Lignes |
|---------|-------------|--------|
| `auth.js` | 5 routes d'authentification avec validation | ~25 |

### Fichiers Principaux
| Fichier | Description | Lignes |
|---------|-------------|--------|
| `server.js` | Point d'entrée Express, middlewares sécurité, routes, error handling | ~95 |
| `test-api.js` | 7 tests automatisés de l'API | ~280 |

### Documentation
| Fichier | Description | Lignes |
|---------|-------------|--------|
| `README.md` | Documentation complète API (endpoints, exemples, sécurité) | ~290 |
| `QUICKSTART.md` | Guide de démarrage rapide pas-à-pas | ~180 |
| `examples/react-native-integration.js` | Service d'auth complet pour React Native | ~250 |

### Configuration & Scripts
| Fichier | Description |
|---------|-------------|
| `.env` | Variables d'environnement (configuré) |
| `.env.example` | Template |
| `database-setup.sql` | Script création BDD MySQL |
| `ShopLens-Auth.postman_collection.json` | Collection Postman avec 5 requêtes |
| `package.json` | Scripts: start, dev, test |

## Endpoints API Disponibles

### Authentification (`/api/auth`)

| Méthode | Endpoint | Description | Protection |
|---------|----------|-------------|-----------|
| POST | `/register/user` | Inscription utilisateur | ❌ |
| POST | `/login/user` | Connexion utilisateur | ❌ |
| POST | `/register/merchant` | Inscription marchand | ❌ |
| POST | `/login/merchant` | Connexion marchand | ❌ |
| GET | `/me` | Profil utilisateur connecté | ✅ JWT |

## Modèles de Données

### User (10 champs)
```
id, email, password, first_name, last_name, phone,
avatar_url, is_active, last_login, created_at, updated_at
```

### Merchant (19 champs)
```
id, email, password, business_name, contact_name, phone,
address, city, postal_code, country, latitude, longitude,
description, website_url, logo_url, is_verified, is_active,
last_login, created_at, updated_at
```

## Scripts NPM

```bash
npm start      # Production (node server.js)
npm run dev    # Développement avec auto-reload (nodemon)
npm test       # Tests automatisés (7 tests)
```

## Dépendances Installées (12 production)

| Package | Version | Utilisation |
|---------|---------|-------------|
| express | 5.2.1 | Framework web |
| sequelize | 6.37.7 | ORM MySQL |
| mysql2 | 3.16.0 | Driver MySQL |
| bcrypt | 6.0.0 | Hash mots de passe |
| jsonwebtoken | 9.0.3 | JWT |
| express-validator | 7.3.1 | Validation inputs |
| dotenv | 17.2.3 | Variables d'env |
| cors | 2.8.5 | CORS |
| helmet | 8.1.0 | Sécurité headers |
| multer | 2.0.2 | Upload fichiers (prêt) |
| @google-cloud/vision | 5.3.4 | Google Vision API (prêt) |

## Fonctionnalités Implémentées

✅ Inscription/Connexion utilisateurs
✅ Inscription/Connexion marchands
✅ Hash automatique bcrypt (10 rounds)
✅ Génération JWT avec expiration
✅ Middleware d'authentification JWT
✅ Validation stricte des inputs
✅ Gestion d'erreurs robuste
✅ CORS configuré
✅ Headers de sécurité (Helmet)
✅ Protection injection SQL (Sequelize)
✅ Tests automatisés
✅ Documentation complète
✅ Collection Postman
✅ Exemples React Native

## Prochaines Fonctionnalités

### Backend
- [ ] Upload images (avatar/logo)
- [ ] Google Cloud Vision API
- [ ] Modèle Product
- [ ] Modèle Search
- [ ] Modèle Favorite
- [ ] CRUD Produits
- [ ] Recherche par image
- [ ] Géolocalisation
- [ ] Reset mot de passe
- [ ] Rate limiting

### Frontend
- [ ] Initialisation React Native
- [ ] Écrans Login/Register
- [ ] Navigation
- [ ] Service API
- [ ] Capture photo
- [ ] Upload image
- [ ] Résultats recherche
- [ ] Carte Google Maps
- [ ] Profil utilisateur
- [ ] Favoris et historique

## Statistiques

- **Total fichiers créés:** 19
- **Total lignes de code:** ~2,000+
- **Dépendances installées:** 266 packages
- **Endpoints opérationnels:** 5
- **Modèles de données:** 2
- **Tests automatisés:** 7
- **Documentation:** 4 fichiers

---

**Système d'authentification 100% opérationnel!** 🎉
