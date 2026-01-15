const express = require('express');
const app = express();
const PORT = 3000;

// Route pour l'accueil 
app.get('/', (req, res) => {
  res.json({ message: "Bienvenue sur l'API !" });
});

// Endpoint de vérification
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Application fonctionnelle !' });
});

// Démarrage du serveur que si le fichier est exécuté directement 
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
  });
}


module.exports = app;