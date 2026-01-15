# Utilise une image Node.js légère (LTS)
FROM node:18-alpine

# Définit le répertoire de travail dans le conteneur
WORKDIR /app

# Copie les fichiers de configuration et d'installation
COPY package.json .

# Installe les dépendances
RUN npm install --production

# Copie le reste de l'application
COPY . .

# Expose le port 3000
EXPOSE 3000

# Commande pour démarrer l'application
CMD ["npm", "start"]
