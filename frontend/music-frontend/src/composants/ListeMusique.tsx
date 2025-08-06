
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Définition de l'interface pour le type Musique
interface Musique {
  id: number;
  title: string;
  artist: string;
  // Ajoutez d'autres propriétés si votre modèle en a, comme createdAt, updatedAt
}

const ListeMusique: React.FC = () => {
  // État pour stocker la liste des musiques
  const [musiques, setMusiques] = useState<Musique[]>([]);
  // État pour gérer l'état de chargement
  const [chargement, setChargement] = useState<boolean>(true);
  // État pour gérer les erreurs
  const [erreur, setErreur] = useState<string | null>(null);

  // useEffect est utilisé pour exécuter du code après le rendu du composant
  // Le tableau vide [] en second argument signifie que l'effet ne s'exécute qu'une seule fois, au montage du composant
  useEffect(() => {
    const recupererMusiques = async () => {
      try {
        // Indiquer que le chargement est en cours
        setChargement(true);
        setErreur(null); // Réinitialiser l'erreur précédente

        // Effectuer la requête GET vers votre API NestJS
        const reponse = await axios.get('http://localhost:3000/music');

        // Mettre à jour l'état 'musiques' avec les données reçues
        setMusiques(reponse.data);
      } catch (err) {
        // En cas d'erreur, stocker le message d'erreur
        setErreur('Erreur lors du chargement des musiques. Veuillez vérifier que le back-end est lancé.');
        console.error('Erreur de l\'API:', err); // Afficher l'erreur dans la console pour le débogage
      } finally {
        // Indiquer que le chargement est terminé, qu'il y ait eu une erreur ou non
        setChargement(false);
      }
    };

    recupererMusiques(); // Appeler la fonction de récupération au montage du composant
  }, []); // Dépendances vides pour un seul appel au montage

  // Affichage conditionnel en fonction de l'état de chargement ou d'erreur
  if (chargement) {
    return <div className="message-chargement">Chargement des musiques...</div>;
  }

  if (erreur) {
    return <div className="message-erreur">{erreur}</div>;
  }

  // Affichage de la liste des musiques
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