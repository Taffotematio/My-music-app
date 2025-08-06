
import React from 'react';
import ListeMusique from './composants/ListeMusique'; // Importez votre nouveau composant
import './App.css'; // Gardez ou ajoutez cette ligne si vous avez un fichier CSS global

function App() {
  return (
    <div className="App">
      <header className="app-entete">
        <h1>Mon Application de Musique</h1>
      </header>
      <main className="app-contenu">
        <ListeMusique /> {/* Affichez le composant de liste de musiques ici */}
      </main>
      <footer className="app-pied-de-page">
        <p>© 2025 Mon App Musique</p>
      </footer>
    </div>
  );
}

export default App;