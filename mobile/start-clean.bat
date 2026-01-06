@echo off
echo Nettoyage du cache Expo...
if exist .expo rmdir /s /q .expo
if exist android\app\build rmdir /s /q android\app\build

echo Demarrage d'Expo avec cache nettoye...
npm start -- --clear
