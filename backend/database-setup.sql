-- Script de création de la base de données ShopLens
-- À exécuter dans MySQL avant de démarrer le serveur

-- Créer la base de données
CREATE DATABASE IF NOT EXISTS shoplens_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Utiliser la base de données
USE shoplens_db;

-- Les tables seront créées automatiquement par Sequelize au démarrage du serveur
-- Ce script sert uniquement à créer la base de données

-- Vérifier que la base de données a été créée
SHOW DATABASES LIKE 'shoplens_db';

-- Afficher les informations de la base de données
SELECT
    DEFAULT_CHARACTER_SET_NAME as charset,
    DEFAULT_COLLATION_NAME as collation
FROM information_schema.SCHEMATA
WHERE SCHEMA_NAME = 'shoplens_db';
