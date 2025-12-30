import React from "react";
import Player from "./Player.jsx";
import players from "./players.js";

const PlayersList = () => {
  return (
    <div className="flex flex-wrap justify-center">
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
};

export default PlayersList;
