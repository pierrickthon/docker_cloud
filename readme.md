# TP CI/CD : Déploiement automatisé d’une application Node.js

**Auteur** : Yann THON
**Contexte** : Projet réalisé dans le cadre d’un TP pour industrialiser le déploiement d’une application web avec Docker, GitHub Actions et Azure.

## 🔧 Fonctionnement du pipeline CI/CD

### **1. Déclenchement du pipeline**
- Le pipeline est **déclenché automatiquement** à chaque `git push` sur la branche `main`.
- **Fichier clé** : `.github/workflows/deploy.yml` (workflow GitHub Actions).
- **Condition** : Aucun déclenchement manuel n’est nécessaire après le push.

---

### **2. Étapes du pipeline**
Le workflow est divisé en **4 jobs principaux** :

#### **Job 1 : Tests unitaires**
- **Objectif** : Vérifier que le code fonctionne comme attendu.
- **Outils** : Jest + Supertest.
- **Commande** : `npm test`.
- **Critère de succès** : Tous les tests unitaires doivent passer (sinon, le pipeline échoue).

#### **Job 2 : Tests E2E**
- **Objectif** : Simuler un parcours utilisateur réel et valider l’intégration.
- **Outils** : Cypress.
- **Commande** : `npm run test:e2e`.
- **Critère de succès** : Les tests E2E doivent passer (ex: vérification de `/health` et d’un autre endpoint).

#### **Job 3 : Build & Push Docker**
- **Objectif** : Construire l’image Docker et la pousser sur Docker Hub.
- **Outils** : Docker CLI + GitHub Secrets.
- **Commandes** :
  ```yaml
  docker build -t <DOCKER_HUB_USERNAME>/tp-ci-cd\:latest .
  docker push <DOCKER_HUB_USERNAME>/tp-ci-cd\:latest
---

##  Description du projet
Ce projet démontre une **chaîne CI/CD complète** pour une application Node.js :
- **Tests unitaires** (Jest)
- **Tests E2E** (Cypress)
- **Dockerisation** de l’application
- **Déploiement automatisé** sur Docker Hub et une VM Azure via GitHub Actions.

---

## Stacks technos
- **Node.js** (Express) : Application backend simple.
- **Docker** : Conteneurisation de l’application.
- **GitHub Actions** : Automatisation de la pipeline CI/CD.
- **Cypress** : Tests end-to-end.
- **Jest** : Tests unitaires.
- **Azure VM** : Hébergement de l’application en production.

1. Application Node.js minimaliste

Pourquoi ? :

Facile à dockeriser et à tester.
Permet de se concentrer sur la pipeline CI/CD sans complexité inutile.

Endpoint /health :

Standard pour vérifier la santé de l’application (utilisé en production).

2. Tests unitaires avec Jest

Pourquoi ? :

Jest est le framework de test le plus populaire pour Node.js.
Intégration facile avec GitHub Actions.

Supertest :

Permet de simuler des requêtes HTTP pour tester les endpoints.

## Comment le déploiement est déclenché : 

Déploiement déclenché

Condition : Le déploiement n’est déclenché que si tous les jobs précédents réussissent (tests unitaires, tests E2E, build Docker).
Mécanisme : GitHub Actions utilise la directive needs pour chaîner les jobs :
```bash
build-and-push:
  needs: e2e-test  
deploy:
  needs: build-and-push  
```
---

##  Étapes réalisées

### 1. **Création de l’application Node.js**
- Application minimaliste avec un endpoint `/health`.
- **Port** : 3000.
- **Commande de démarrage** : `npm start`.

### 2. **Tests unitaires (Jest)**
- Test de l’endpoint `/health` pour vérifier le statut `200` et le bon format de réponse.
- **Commande** : `npm test`.

### 3. **Tests E2E (Cypress)**
- Vérification de la disponibilité de l’application via `/health`.
- Test d’un second endpoint (`/`).
- **Commande** : `npm run test:e2e`.

### 4. **Dockerisation**
- **Dockerfile** : Image légère basée sur `node:18-alpine`.
- **Commandes** :
  ```bash
  docker build -t tp-ci-cd .
  docker run -p 3000:3000 tp-ci-cd

### 5. **Problèmes**

- Cypress ne démarrait pas car je lancais l'application avant de démarrer les tests E2E.  
- Connexion impossible à la clé SSh car je n'arrivais pas à créer une VM depuis Azure.
- Mon image Docker ne se lancait pas car je l'exposais pas sur le bon port. 

### 6. **Légende**

Voici quelques images de mon projet : 

![conteneur_docker](/node/images/conteneur_docker.png)

![vm_azure](/node/images/vm_azure.png)

![tests_unitaires](/node/images/tests_unitaires.png)

![teste2e](/node/images/teste2e.png)

![adresse_ip](/node/images/configuration_adresse_ip.png)


