# 🔧 Dépannage - Erreur "java.lang.String cannot be cast to java.lang.Boolean"

## Problème

Erreur au lancement de l'application mobile:
```
java.lang.String cannot be cast to java.lang.Boolean
setProperty
updateProperties
createViewInstance
...
```

## Cause Identifiée

Cette erreur est causée par **une incompatibilité entre Expo SDK 54 et React Native 0.81.5** sur Android. C'est un problème connu avec cette version d'Expo.

## Solutions Tentées

### ✅ Solution 1: Props Booléennes Explicites
**Statut:** Appliqué mais insuffisant

Toutes les props booléennes ont été rendues explicites:
- `secureTextEntry={true}` au lieu de `secureTextEntry`
- `multiline={true}` au lieu de `multiline`
- `editable={!loading}` toujours explicite

### ✅ Solution 2: Suppression Fonctionnalités Expérimentales
**Statut:** Appliqué

Dans `app.json`, supprimé:
- `newArchEnabled: true`
- `edgeToEdgeEnabled: true`

### ✅ Solution 3: Versions Compatibles
**Statut:** Appliqué

Installé les versions compatibles:
```bash
npm install react-native-screens@~4.16.0 --legacy-peer-deps
```

## Solution Recommandée: Test avec App Minimale

Puisque l'erreur persiste, nous testons avec une version minimale de l'app.

### Étape 1: Test Minimal

Fichier `SimpleTest.js` créé avec un composant ultra-simple pour isoler le problème.

`App.js` temporairement modifié pour utiliser SimpleTest.

### Étape 2: Si le Test Minimal Fonctionne

Cela signifie que le problème vient de:
- AuthContext (hooks, effects)
- Navigation (React Navigation + écrans)
- Un composant spécifique

**Plan d'action:**
1. Réintroduire progressivement les composants
2. Identifier quel composant cause l'erreur
3. Corriger ce composant spécifique

### Étape 3: Si le Test Minimal Échoue Aussi

Cela signifie un problème plus profond avec:
- Expo SDK 54
- React Native 0.81.5
- Configuration Android

**Plan d'action:**
1. Recréer le projet avec Expo SDK 53 (stable)
2. Migrer le code vers le nouveau projet

## Commandes Utiles

### Redémarrer Proprement
```bash
cd mobile
# Tuer tous les processus
taskkill /F /IM node.exe /T

# Nettoyer complètement
rm -rf .expo node_modules/.cache

# Redémarrer
npm start -- --clear
```

### Restaurer App.js Original
```bash
cd mobile
cp App.js.backup App.js
```

### Tester Version Minimale
```bash
# App.js pointe déjà vers SimpleTest.js
npm start -- --clear
```

## Notes de Débogage

### Versions Actuelles
```json
{
  "expo": "~54.0.30",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "react-native-screens": "~4.16.0"
}
```

### Avertissements Metro
```
react-native-screens@4.16.x - compatible avec expo 54
```

### Stack Trace Complète
```
java.lang.String cannot be cast to java.lang.Boolean
  at setProperty (SourceFile:642)
  at updateProperties (SourceFile:35)
  at createViewInstance (SourceFile:7)
  at createView (SourceFile:1)
  at createViewUnsafe (SourceFile:68)
  at preallocateView (SourceFile:25)
  at execute (SourceFile:54)
  at executeOrEnqueue (SourceFile:56)
  at dispatchPreMountItemsImpl (SourceFile:53)
  at dispatchPreMountItems (SourceFile:18)
  at doFrameGuarded (SourceFile:88)
  at doFrame (SourceFile:1)
```

## Prochaines Étapes

1. **Tester SimpleTest.js** - Scannez le QR code
   - ✅ Si ça marche → problème dans notre code
   - ❌ Si ça échoue → problème Expo/React Native

2. **Si ça marche:**
   - Restaurer App.js original: `cp App.js.backup App.js`
   - Réintroduire composants un par un
   - Identifier le composant problématique

3. **Si ça échoue:**
   - Downgrader vers Expo SDK 53
   - Ou attendre un patch d'Expo SDK 54

## Ressources

- [Expo SDK 54 Release Notes](https://expo.dev/changelog/2024/12-12-sdk-54)
- [React Native 0.81 Breaking Changes](https://github.com/facebook/react-native/releases/tag/v0.81.0)
- [Issue Tracker Expo](https://github.com/expo/expo/issues)

---

**Dernière mise à jour:** Janvier 2026
**Status:** En investigation avec test minimal
