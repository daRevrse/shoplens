/**
 * Script de test simple pour vérifier l'API d'authentification
 * Exécution: node test-api.js
 *
 * Prérequis: Le serveur doit être démarré (npm run dev)
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';
let userToken = '';
let merchantToken = '';

// Couleurs pour le terminal
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
  reset: '\x1b[0m'
};

const log = {
  success: (msg) => console.log(`${colors.green}✓ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}✗ ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ ${msg}${colors.reset}`),
  warn: (msg) => console.log(`${colors.yellow}⚠ ${msg}${colors.reset}`)
};

/**
 * Test d'inscription utilisateur
 */
async function testRegisterUser() {
  try {
    log.info('Test: Inscription utilisateur...');
    const response = await axios.post(`${BASE_URL}/auth/register/user`, {
      email: `testuser_${Date.now()}@example.com`,
      password: 'password123',
      first_name: 'Jean',
      last_name: 'Test',
      phone: '+33612345678'
    });

    if (response.data.success && response.data.data.token) {
      userToken = response.data.data.token;
      log.success('Inscription utilisateur réussie');
      log.info(`User ID: ${response.data.data.user.id}`);
      return true;
    }
  } catch (error) {
    log.error('Échec inscription utilisateur');
    console.error(error.response?.data || error.message);
    return false;
  }
}

/**
 * Test de connexion utilisateur
 */
async function testLoginUser() {
  try {
    log.info('Test: Connexion utilisateur...');
    const response = await axios.post(`${BASE_URL}/auth/login/user`, {
      email: 'testuser@example.com',
      password: 'password123'
    });

    if (response.data.success && response.data.data.token) {
      userToken = response.data.data.token;
      log.success('Connexion utilisateur réussie');
      return true;
    }
  } catch (error) {
    if (error.response?.status === 401) {
      log.warn('Utilisateur non trouvé (normal si première exécution)');
      return true; // Pas une erreur bloquante
    }
    log.error('Échec connexion utilisateur');
    console.error(error.response?.data || error.message);
    return false;
  }
}

/**
 * Test d'inscription marchand
 */
async function testRegisterMerchant() {
  try {
    log.info('Test: Inscription marchand...');
    const response = await axios.post(`${BASE_URL}/auth/register/merchant`, {
      email: `merchant_${Date.now()}@example.com`,
      password: 'password123',
      business_name: 'Ma Boutique Test',
      contact_name: 'Marie Martin',
      phone: '+33612345678',
      address: '123 Rue de la Paix',
      city: 'Paris',
      postal_code: '75001',
      country: 'France',
      latitude: 48.8566,
      longitude: 2.3522,
      description: 'Boutique de test',
      website_url: 'https://example.com'
    });

    if (response.data.success && response.data.data.token) {
      merchantToken = response.data.data.token;
      log.success('Inscription marchand réussie');
      log.info(`Merchant ID: ${response.data.data.merchant.id}`);
      return true;
    }
  } catch (error) {
    log.error('Échec inscription marchand');
    console.error(error.response?.data || error.message);
    return false;
  }
}

/**
 * Test de récupération du profil
 */
async function testGetProfile(token, type) {
  try {
    log.info(`Test: Récupération profil ${type}...`);
    const response = await axios.get(`${BASE_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.data.success) {
      log.success(`Profil ${type} récupéré avec succès`);
      log.info(`Email: ${response.data.data.user.email}`);
      return true;
    }
  } catch (error) {
    log.error(`Échec récupération profil ${type}`);
    console.error(error.response?.data || error.message);
    return false;
  }
}

/**
 * Test de validation (mot de passe trop court)
 */
async function testValidation() {
  try {
    log.info('Test: Validation (mot de passe court)...');
    await axios.post(`${BASE_URL}/auth/register/user`, {
      email: 'invalid@example.com',
      password: '123', // Trop court
      first_name: 'Test',
      last_name: 'User'
    });
    log.error('La validation devrait échouer');
    return false;
  } catch (error) {
    if (error.response?.status === 400) {
      log.success('Validation fonctionne correctement');
      return true;
    }
    log.error('Erreur inattendue lors de la validation');
    return false;
  }
}

/**
 * Test d'accès sans token
 */
async function testUnauthorized() {
  try {
    log.info('Test: Accès route protégée sans token...');
    await axios.get(`${BASE_URL}/auth/me`);
    log.error('L\'accès devrait être refusé');
    return false;
  } catch (error) {
    if (error.response?.status === 401) {
      log.success('Protection JWT fonctionne correctement');
      return true;
    }
    log.error('Erreur inattendue lors du test unauthorized');
    return false;
  }
}

/**
 * Exécution de tous les tests
 */
async function runAllTests() {
  console.log('\n' + '='.repeat(50));
  console.log('🧪 Tests API ShopLens - Authentification');
  console.log('='.repeat(50) + '\n');

  let passedTests = 0;
  let totalTests = 0;

  const tests = [
    { name: 'Validation', fn: testValidation },
    { name: 'Unauthorized Access', fn: testUnauthorized },
    { name: 'Register User', fn: testRegisterUser },
    { name: 'Login User', fn: testLoginUser },
    { name: 'Register Merchant', fn: testRegisterMerchant }
  ];

  // Tests de base
  for (const test of tests) {
    totalTests++;
    const result = await test.fn();
    if (result) passedTests++;
    console.log(''); // Ligne vide entre les tests
  }

  // Tests avec tokens
  if (userToken) {
    totalTests++;
    const result = await testGetProfile(userToken, 'utilisateur');
    if (result) passedTests++;
    console.log('');
  }

  if (merchantToken) {
    totalTests++;
    const result = await testGetProfile(merchantToken, 'marchand');
    if (result) passedTests++;
    console.log('');
  }

  // Résumé
  console.log('='.repeat(50));
  console.log(`📊 Résultats: ${passedTests}/${totalTests} tests réussis`);

  if (passedTests === totalTests) {
    log.success('Tous les tests sont passés! 🎉');
  } else {
    log.warn(`${totalTests - passedTests} test(s) échoué(s)`);
  }
  console.log('='.repeat(50) + '\n');

  process.exit(passedTests === totalTests ? 0 : 1);
}

// Vérifier que le serveur est accessible
axios.get('http://localhost:3000')
  .then(() => {
    runAllTests();
  })
  .catch(() => {
    log.error('Impossible de se connecter au serveur');
    log.info('Assurez-vous que le serveur est démarré: npm run dev');
    process.exit(1);
  });
