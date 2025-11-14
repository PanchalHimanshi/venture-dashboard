// src/components/KeyPlayers.jsx
import React from 'react';

const KeyPlayers = ({ players }) => {
  return (
    <section className="section">
      <h2>Key Players</h2>
      <div className="card-grid">
        {players.map((player, idx) => (
          <div key={idx} className="card">
            <h3>{player.name}</h3>
            <p className="focus">{player.focus}</p>
            <p className="funding">Funding: {player.funding}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KeyPlayers;