import React from "react";

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  return (
    <div className="
      max-w-xs bg-white rounded-lg shadow-lg overflow-hidden m-4
      transform transition duration-300 hover:scale-105 hover:shadow-2xl hover:ring-4 hover:ring-blue-400
    ">
      <img className="w-full h-48 object-cover" src={imageUrl} alt={name} />
      <div className="p-4 text-center">
        <h2 className="text-xl font-bold mb-2">{name}</h2>
        <p><strong>Équipe:</strong> {team}</p>
        <p><strong>Nationalité:</strong> {nationality}</p>
        <p><strong>Numéro:</strong> {jerseyNumber}</p>
        <p><strong>Âge:</strong> {age}</p>
      </div>
    </div>
  );
};

// Props par défaut
Player.defaultProps = {
  name: "Joueur inconnu",
  team: "Équipe inconnue",
  nationality: "Inconnue",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/150"
};

export default Player;
