import React, { useState } from 'react';
import ListeMusique from './composants/ListeMusique';
import FormulaireMusique from './composants/FormulaireMusique'; // Importez le nouveau formulaire
import './App.css'; // Si vous utilisez des styles

function App() {
  // Nous utilisons un état pour forcer le rafraîchissement de la liste
  const [rafraichir, setRafraichir] = useState(false);

  const handleMusiqueCreee = () => {
    // Cette fonction sera appelée par le formulaire.
    // On change l'état pour que la liste se mette à jour.
    setRafraichir(prev => !prev);
  };

  return (
    <div className="App">
      <header className="app-entete">
        <h1>Mon Application de Musique</h1>
      </header>
      <main className="app-contenu">
        <FormulaireMusique onMusiqueCreee={handleMusiqueCreee} /> {/* Affichez le formulaire */}
        <hr /> {/* Séparateur visuel */}
        <ListeMusique rafraichir={rafraichir} /> {/* Passez l'état de rafraîchissement à la liste */}
      </main>
      <footer className="app-pied-de-page">
        <p>© 2025 Mon App Musique</p>
      </footer>
    </div>
  );
}

export default App;