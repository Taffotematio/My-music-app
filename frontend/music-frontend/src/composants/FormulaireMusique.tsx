import React, { useState } from 'react';
import axios from 'axios';

interface FormulaireMusiqueProps {
  onMusiqueCreee: () => void; // Fonction de rappel pour mettre à jour la liste après une création
}

const FormulaireMusique: React.FC<FormulaireMusiqueProps> = ({ onMusiqueCreee }) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêche le rechargement de la page
    setChargement(true);
    setErreur(null);

    try {
      // Envoi des données du formulaire à l'API POST /music
      await axios.post('http://localhost:3000/music', { title, artist });

      // Réinitialiser les champs du formulaire après succès
      setTitle('');
      setArtist('');

      // Appeler la fonction de rappel pour rafraîchir la liste des musiques
      onMusiqueCreee();

    } catch (err) {
      setErreur('Erreur lors de la création de la musique.');
      console.error('Erreur API:', err);
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="formulaire-musique-contenant">
      <h3>Ajouter une nouvelle musique</h3>
      <form onSubmit={handleSubmit}>
        <div className="champ-formulaire">
          <label htmlFor="title">Titre :</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="champ-formulaire">
          <label htmlFor="artist">Artiste :</label>
          <input
            id="artist"
            type="text"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={chargement}>
          {chargement ? 'Création en cours...' : 'Ajouter la musique'}
        </button>
        {erreur && <p className="message-erreur">{erreur}</p>}
      </form>
    </div>
  );
};

export default FormulaireMusique;