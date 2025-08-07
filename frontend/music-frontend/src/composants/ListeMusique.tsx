import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Musique {
  id: number;
  title: string;
  artist: string;
}

interface ListeMusiqueProps {
  rafraichir: boolean; // La nouvelle prop pour rafraîchir la liste
}

const ListeMusique: React.FC<ListeMusiqueProps> = ({ rafraichir }) => {
  const [musiques, setMusiques] = useState<Musique[]>([]);
  const [chargement, setChargement] = useState<boolean>(true);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    const recupererMusiques = async () => {
      try {
        setChargement(true);
        setErreur(null);
        const reponse = await axios.get('http://localhost:3000/music');
        setMusiques(reponse.data);
      } catch (err) {
        setErreur('Erreur lors du chargement des musiques.');
        console.error('Erreur de l\'API:', err);
      } finally {
        setChargement(false);
      }
    };

    recupererMusiques();
  }, [rafraichir]); // L'effet s'exécute à chaque fois que 'rafraichir' change

  // Le reste du code d'affichage reste inchangé
  if (chargement) {
    return <div className="message-chargement">Chargement des musiques...</div>;
  }
  // ... (le reste du code est identique)
  if (erreur) {
    return <div className="message-erreur">{erreur}</div>;
  }

  return (
    <div className="liste-musique-contenant">
      <h2 className="titre-liste">Liste des Musiques</h2>
      {musiques.length === 0 ? (
        <p className="message-vide">Aucune musique trouvée. Ajoutez-en une !</p>
      ) : (
        <ul className="liste-elements">
          {musiques.map((musique) => (
            <li key={musique.id} className="element-musique">
              <span className="titre-musique">{musique.title}</span> - <span className="artiste-musique">{musique.artist}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ListeMusique;