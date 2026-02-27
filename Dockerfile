# Stage 1: Build
FROM node:20-alpine

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install --production

# Copier le reste de l'application
COPY . .

# Exposer le port (par défaut)
EXPOSE 3000

# Commande par défaut
CMD ["node", "server.js"]
