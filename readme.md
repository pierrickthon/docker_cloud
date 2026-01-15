# TP CI/CD : Déploiement automatisé d’une application Node.js

**Auteur** : Yann THON
**Contexte** : Projet réalisé dans le cadre d’un TP pour industrialiser le déploiement d’une application web avec Docker, GitHub Actions et Azure.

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

---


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
