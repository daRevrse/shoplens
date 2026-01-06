# 🧪 Guide de Test - ShopLens Authentication

Guide complet pour tester le système d'authentification Backend + Frontend.

---

## 📋 Prérequis

Avant de commencer les tests:

- [x] MySQL installé et lancé
- [x] Base de données `shoplens_db` créée
- [x] Backend: dépendances installées (`npm install`)
- [x] Mobile: dépendances installées (`npm install`)
- [x] IP locale configurée dans `mobile/src/constants/config.js`

---

## 🚀 Démarrage des Services

### Terminal 1: Backend

```bash
cd backend
npm run dev
```

**Vérification:**
```
✅ Base de données connectée
✅ Modèles synchronisés
✅ Serveur démarré sur http://localhost:3000
```

### Terminal 2: Mobile

```bash
cd mobile
npm start
```

**Vérification:**
```
✅ Metro bundler démarré
✅ QR code affiché
✅ Pas d'erreurs de compilation
```

---

## 🧪 Scénarios de Test

### Test 1: Inscription Utilisateur Mobile

**Objectif:** Créer un compte utilisateur depuis l'app mobile

**Étapes:**
1. Ouvrez l'app mobile (scannez le QR code)
2. Sur l'écran de connexion, cliquez **"S'inscrire"**
3. Sélectionnez **"Utilisateur"**
4. Remplissez le formulaire:
   ```
   Email: testuser@example.com
   Mot de passe: Password123
   Confirmer: Password123
   Prénom: Jean
   Nom: Dupont
   Téléphone: +33612345678
   ```
5. Cliquez **"S'inscrire"**

**Résultat attendu:**
- ✅ Requête POST vers `/api/auth/register/user`
- ✅ Backend log: `Nouvel utilisateur inscrit: testuser@example.com`
- ✅ Mobile: Navigation automatique vers ProfileScreen
- ✅ Profil affiché avec les bonnes informations
- ✅ Token stocké dans AsyncStorage

**Vérification backend:**
```bash
# Dans le terminal backend, vous devriez voir:
POST /api/auth/register/user 201 (...)
Nouvel utilisateur inscrit: testuser@example.com
```

**Vérification base de données:**
```sql
SELECT * FROM users WHERE email = 'testuser@example.com';
-- Doit afficher l'utilisateur créé
```

---

### Test 2: Inscription Marchand Mobile

**Objectif:** Créer un compte marchand depuis l'app mobile

**Étapes:**
1. Si connecté, déconnectez-vous
2. Sur l'écran de connexion, cliquez **"S'inscrire"**
3. Sélectionnez **"Marchand"**
4. Remplissez le formulaire:
   ```
   Email: testmerchant@example.com
   Mot de passe: Password123
   Confirmer: Password123
   Nom entreprise: Ma Boutique
   Type: Commerce de détail
   Adresse: 123 Rue de Paris
   Ville: Paris
   Code postal: 75001
   Téléphone: +33612345678
   ```
5. Cliquez **"S'inscrire"**

**Résultat attendu:**
- ✅ Requête POST vers `/api/auth/register/merchant`
- ✅ Backend log: `Nouveau marchand inscrit: testmerchant@example.com`
- ✅ Mobile: Navigation vers ProfileScreen
- ✅ Profil marchand affiché (business_name, address, etc.)

---

### Test 3: Connexion Utilisateur

**Objectif:** Se connecter avec un compte utilisateur existant

**Étapes:**
1. Sur l'écran de connexion
2. Sélectionnez **"Utilisateur"**
3. Entrez:
   ```
   Email: testuser@example.com
   Mot de passe: Password123
   ```
4. Cliquez **"Se connecter"**

**Résultat attendu:**
- ✅ Requête POST vers `/api/auth/login/user`
- ✅ Backend log: `Utilisateur connecté: testuser@example.com`
- ✅ Mobile: Token reçu et stocké
- ✅ Navigation vers ProfileScreen
- ✅ `last_login` mis à jour en base

---

### Test 4: Connexion Marchand

**Objectif:** Se connecter avec un compte marchand existant

**Étapes:**
1. Sur l'écran de connexion
2. Sélectionnez **"Marchand"**
3. Entrez:
   ```
   Email: testmerchant@example.com
   Mot de passe: Password123
   ```
4. Cliquez **"Se connecter"**

**Résultat attendu:**
- ✅ Requête POST vers `/api/auth/login/merchant`
- ✅ Backend log: `Marchand connecté: testmerchant@example.com`
- ✅ Mobile: Token reçu
- ✅ ProfileScreen affiché avec infos marchand

---

### Test 5: Récupération du Profil

**Objectif:** Vérifier que le profil est bien chargé

**Étapes:**
1. Connecté sur ProfileScreen
2. Observez les données affichées

**Résultat attendu:**
- ✅ Requête GET vers `/api/auth/me` au chargement
- ✅ Token envoyé dans header `Authorization: Bearer ...`
- ✅ Profil reçu et affiché correctement
- ✅ Email non modifiable (grisé)
- ✅ Autres champs affichés

**Vérification backend:**
```bash
GET /api/auth/me 200
```

---

### Test 6: Modification du Profil Utilisateur

**Objectif:** Modifier les informations d'un utilisateur

**Étapes:**
1. Connecté en tant qu'utilisateur
2. Sur ProfileScreen, cliquez **"Modifier le profil"**
3. Changez:
   ```
   Prénom: Pierre
   Nom: Martin
   Téléphone: +33698765432
   ```
4. Cliquez **"Sauvegarder"**

**Résultat attendu:**
- ✅ Requête PUT vers `/api/auth/user/profile`
- ✅ Backend log: `Profil utilisateur mis à jour: ...`
- ✅ Mobile: Message "Profil mis à jour avec succès"
- ✅ Nouvelles données affichées immédiatement
- ✅ AsyncStorage mis à jour

**Vérification base de données:**
```sql
SELECT first_name, last_name, phone FROM users
WHERE email = 'testuser@example.com';
-- Doit afficher: Pierre, Martin, +33698765432
```

---

### Test 7: Modification du Profil Marchand

**Objectif:** Modifier les informations d'un marchand

**Étapes:**
1. Connecté en tant que marchand
2. Sur ProfileScreen, cliquez **"Modifier le profil"**
3. Changez:
   ```
   Nom entreprise: Boutique Parisienne
   Description: Meilleur commerce de Paris
   Site web: https://boutique-paris.fr
   ```
4. Cliquez **"Sauvegarder"**

**Résultat attendu:**
- ✅ Requête PUT vers `/api/auth/merchant/profile`
- ✅ Backend log: `Profil marchand mis à jour: ...`
- ✅ Mobile: Message de succès
- ✅ Nouvelles données affichées

---

### Test 8: Déconnexion

**Objectif:** Se déconnecter proprement

**Étapes:**
1. Connecté sur ProfileScreen
2. Cliquez **"Déconnexion"**
3. Confirmez dans l'alerte

**Résultat attendu:**
- ✅ Requête POST vers `/api/auth/logout`
- ✅ Backend: Token ajouté à la blacklist
- ✅ Mobile: AsyncStorage nettoyé
- ✅ Navigation vers LoginScreen
- ✅ Token ne fonctionne plus

**Vérification blacklist:**
```sql
SELECT * FROM token_blacklist ORDER BY created_at DESC LIMIT 1;
-- Doit afficher le token qui vient d'être révoqué
```

**Test supplémentaire:**
Essayez de vous reconnecter avec l'ancien token (via Postman):
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer ANCIEN_TOKEN"

# Doit retourner: 401 "Token révoqué. Veuillez vous reconnecter."
```

---

### Test 9: Persistance de la Session

**Objectif:** Vérifier que la session persiste après fermeture de l'app

**Étapes:**
1. Connectez-vous sur le mobile
2. Vérifiez que vous êtes sur ProfileScreen
3. **Fermez complètement l'application** (pas juste mettre en arrière-plan)
4. **Rouvrez l'application**

**Résultat attendu:**
- ✅ Loader affiché brièvement
- ✅ Token chargé depuis AsyncStorage
- ✅ Requête GET `/api/auth/me` pour rafraîchir
- ✅ ProfileScreen affiché directement (pas de LoginScreen)
- ✅ Données utilisateur affichées

**Vérification backend:**
```bash
# Vous devriez voir au redémarrage de l'app:
GET /api/auth/me 200
```

---

### Test 10: Token Expiré

**Objectif:** Gérer un token JWT expiré

**Note:** Les tokens expirent après 7 jours. Pour tester sans attendre:

**Option 1: Modifier JWT_EXPIRES_IN temporairement**

Dans `backend/.env`:
```env
JWT_EXPIRES_IN=10s  # 10 secondes au lieu de 7d
```

Redémarrez le backend.

**Étapes:**
1. Connectez-vous sur le mobile
2. Attendez 11 secondes
3. Essayez de modifier votre profil

**Résultat attendu:**
- ✅ Requête échoue avec 401
- ✅ Intercepteur Axios détecte le 401
- ✅ AsyncStorage nettoyé automatiquement
- ✅ Redirection vers LoginScreen

**Option 2: Blacklister le token manuellement**

Après connexion, blacklistez le token en BDD:
```sql
INSERT INTO token_blacklist (token, expires_at, reason)
VALUES ('VOTRE_TOKEN', DATE_ADD(NOW(), INTERVAL 7 DAY), 'Test expiration');
```

Puis faites une action dans l'app → 401 → déconnexion auto.

---

### Test 11: Mot de Passe Oublié

**Objectif:** Demander la réinitialisation du mot de passe

**Étapes:**
1. Sur l'écran de connexion
2. Cliquez **"Mot de passe oublié?"**
3. Sélectionnez **"Utilisateur"**
4. Entrez: `testuser@example.com`
5. Cliquez **"Envoyer"**

**Résultat attendu:**
- ✅ Requête POST vers `/api/auth/forgot-password`
- ✅ Backend log: `📧 Email de réinitialisation envoyé`
- ✅ Backend log: `Preview URL: https://ethereal.email/message/...`
- ✅ Mobile: Message "Email envoyé"
- ✅ Retour vers LoginScreen

**Vérification email:**
1. Copiez l'URL du log backend (Preview URL)
2. Ouvrez-la dans votre navigateur
3. Vous voyez l'email avec le lien de réinitialisation

**Vérification base de données:**
```sql
SELECT * FROM password_resets
WHERE email = 'testuser@example.com'
ORDER BY created_at DESC LIMIT 1;
-- Doit afficher un token valide, non utilisé
```

---

### Test 12: Réinitialisation du Mot de Passe

**Objectif:** Réinitialiser le mot de passe avec un token

**Note:** L'écran de réinitialisation n'est pas encore implémenté dans l'app.
On teste via Postman ou cURL.

**Étapes:**
1. Récupérez le token depuis la BDD:
   ```sql
   SELECT token FROM password_resets
   WHERE email = 'testuser@example.com'
   AND used = 0
   ORDER BY created_at DESC LIMIT 1;
   ```

2. Faites la requête de réinitialisation:
   ```bash
   curl -X POST http://localhost:3000/api/auth/reset-password \
     -H "Content-Type: application/json" \
     -d '{
       "token": "VOTRE_TOKEN_ICI",
       "password": "NewPassword456"
     }'
   ```

**Résultat attendu:**
- ✅ Réponse: `{"success": true, "message": "Mot de passe réinitialisé"}`
- ✅ Backend log: `Mot de passe réinitialisé pour: testuser@example.com`
- ✅ Email de confirmation envoyé
- ✅ Token marqué `used = 1` en BDD

**Vérification:**
Connectez-vous sur le mobile avec le nouveau mot de passe:
```
Email: testuser@example.com
Password: NewPassword456
```
✅ Connexion réussie

---

### Test 13: Validation des Erreurs

**Objectif:** Vérifier que les validations fonctionnent

#### Test 13.1: Email invalide

**Étapes:**
1. Inscription ou connexion
2. Entrez: `email-invalide`
3. Essayez de soumettre

**Résultat attendu:**
- ✅ Backend retourne 400: "Email invalide"
- ✅ Mobile affiche l'erreur

#### Test 13.2: Mot de passe trop court

**Étapes:**
1. Inscription
2. Entrez un mot de passe de 4 caractères
3. Soumettez

**Résultat attendu:**
- ✅ Backend retourne 400: "Le mot de passe doit contenir au moins 6 caractères"
- ✅ Mobile affiche l'erreur

#### Test 13.3: Email déjà utilisé

**Étapes:**
1. Inscription
2. Utilisez `testuser@example.com` (déjà existant)
3. Soumettez

**Résultat attendu:**
- ✅ Backend retourne 400: "Cet email est déjà utilisé"
- ✅ Mobile affiche l'erreur

#### Test 13.4: Mauvais mot de passe

**Étapes:**
1. Connexion
2. Bon email, mauvais mot de passe
3. Soumettez

**Résultat attendu:**
- ✅ Backend retourne 401: "Email ou mot de passe incorrect"
- ✅ Mobile affiche l'erreur

---

### Test 14: Autorisation User/Merchant

**Objectif:** Vérifier que les endpoints sont bien protégés par type

#### Test 14.1: User ne peut pas modifier profil merchant

**Avec Postman:**
1. Connectez-vous en tant qu'utilisateur
2. Copiez le token
3. Essayez de modifier un profil marchand:
   ```bash
   curl -X PUT http://localhost:3000/api/auth/merchant/profile \
     -H "Authorization: Bearer TOKEN_USER" \
     -H "Content-Type: application/json" \
     -d '{"business_name": "Hack"}'
   ```

**Résultat attendu:**
- ✅ 403 Forbidden: "Accès réservé aux marchands"

#### Test 14.2: Merchant ne peut pas modifier profil user

**Avec Postman:**
1. Connectez-vous en tant que marchand
2. Copiez le token
3. Essayez de modifier un profil utilisateur:
   ```bash
   curl -X PUT http://localhost:3000/api/auth/user/profile \
     -H "Authorization: Bearer TOKEN_MERCHANT" \
     -H "Content-Type: application/json" \
     -d '{"first_name": "Hack"}'
   ```

**Résultat attendu:**
- ✅ 403 Forbidden: "Accès réservé aux utilisateurs"

---

### Test 15: Performance & Stress

**Objectif:** Tester les performances sous charge

#### Test 15.1: Inscriptions multiples

Créez 10 comptes utilisateur rapidement:
```bash
for i in {1..10}; do
  curl -X POST http://localhost:3000/api/auth/register/user \
    -H "Content-Type: application/json" \
    -d "{
      \"email\": \"user$i@test.com\",
      \"password\": \"password123\",
      \"first_name\": \"User\",
      \"last_name\": \"$i\"
    }"
done
```

**Résultat attendu:**
- ✅ Toutes les requêtes réussissent
- ✅ 10 utilisateurs créés
- ✅ Temps de réponse < 500ms par requête

#### Test 15.2: Requêtes simultanées

Utilisez Apache Bench ou Postman Runner:
```bash
ab -n 100 -c 10 -H "Authorization: Bearer TOKEN" \
  http://localhost:3000/api/auth/me
```

**Résultat attendu:**
- ✅ 100 requêtes traitées
- ✅ 0 erreurs
- ✅ Temps moyen < 100ms

---

## 🎯 Checklist Complète

### Backend

- [ ] Serveur démarre sans erreur
- [ ] Base de données connectée
- [ ] Modèles synchronisés
- [ ] Inscription user fonctionne
- [ ] Inscription merchant fonctionne
- [ ] Connexion user fonctionne
- [ ] Connexion merchant fonctionne
- [ ] GET /me fonctionne
- [ ] PUT user/profile fonctionne
- [ ] PUT merchant/profile fonctionne
- [ ] Logout blacklist le token
- [ ] Forgot password envoie email
- [ ] Reset password fonctionne
- [ ] Validations actives
- [ ] Autorisation user/merchant respectée

### Frontend Mobile

- [ ] App démarre sans erreur
- [ ] Navigation Auth ↔ Main fonctionne
- [ ] Inscription user (UI + API)
- [ ] Inscription merchant (UI + API)
- [ ] Connexion user (UI + API)
- [ ] Connexion merchant (UI + API)
- [ ] ProfileScreen affiche données
- [ ] Modification profil fonctionne
- [ ] Déconnexion nettoie AsyncStorage
- [ ] Session persiste après fermeture
- [ ] Token expiré géré
- [ ] Forgot password (UI + API)
- [ ] Messages d'erreur affichés
- [ ] Loading states visibles

### Intégration

- [ ] Backend ↔ Frontend communiquent
- [ ] Tokens JWT valides
- [ ] Intercepteurs Axios fonctionnent
- [ ] AsyncStorage persiste
- [ ] CORS configuré correctement
- [ ] Erreurs API bien gérées
- [ ] Navigation automatique
- [ ] UX fluide (loading, erreurs, succès)

---

## 📊 Rapport de Test

Après avoir exécuté tous les tests, remplissez ce rapport:

```
Date: ___________
Testeur: ___________

Backend:
- [ ] Tous les endpoints testés
- [ ] Aucune erreur critique
- [ ] Performance acceptable

Frontend:
- [ ] Tous les écrans testés
- [ ] Navigation fluide
- [ ] UX satisfaisante

Intégration:
- [ ] Communication OK
- [ ] Tokens valides
- [ ] Erreurs gérées

Bugs trouvés:
-
-
-

Améliorations suggérées:
-
-
-

Status final: ✅ VALIDÉ / ❌ À CORRIGER
```

---

## 🐛 Bugs Connus

Aucun bug connu actuellement. Si vous trouvez un problème:

1. Notez les étapes pour le reproduire
2. Vérifiez les logs backend et mobile
3. Documentez l'erreur complète
4. Testez sur un autre appareil/émulateur

---

## 🎉 Tests Réussis!

Si tous les tests passent:

✅ **Système d'authentification validé**
✅ **Backend opérationnel**
✅ **Frontend fonctionnel**
✅ **Intégration complète**

**Vous pouvez passer au développement des prochains modules!**

---

**Version:** 1.0.0
**Date:** Janvier 2026
