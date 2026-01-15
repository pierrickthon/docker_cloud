const express = require('express');
const app = express();
const PORT = 3000;

// Endpoint de vérification
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Application fonctionnelle !' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
