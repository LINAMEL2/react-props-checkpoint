import React from "react";
import PlayersList from "./PlayersList.jsx";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">FIFA Players</h1>
      <PlayersList />
    </div>
  );
}

export default App;

