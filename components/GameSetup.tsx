"use client";
import React, { useState } from 'react';

interface GameSetupProps {
  onCreate: () => Promise<string>;
  onJoin: (id: string) => void;
}

const GameSetup: React.FC<GameSetupProps> = ({ onCreate, onJoin }) => {
  const [joinId, setJoinId] = useState('');
  const [createdId, setCreatedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async () => {
    setIsLoading(true);
    const newGameId = await onCreate();
    setCreatedId(newGameId);
    setIsLoading(false);
  };

  return (
    <div className="game-overlay">
      <div className="overlay-box">
        <h2>Face Match Dice</h2>
        <input 
          type="text" 
          value={joinId}
          onChange={(e) => setJoinId(e.target.value.toUpperCase())}
          placeholder="Enter Game ID to Join" 
          disabled={isLoading}
        />
        <button onClick={() => onJoin(joinId)} disabled={isLoading}>Join Game</button>
        <hr style={{ margin: '20px 0' }} />
        <button onClick={handleCreate} disabled={isLoading}>
        {/* <button  disabled={isLoading}> */}
          {isLoading ? 'Creating...' : 'Create New Game'}
        </button>
        {createdId && (
          <div className="game-id-display">
            Share this ID: <strong>{createdId}</strong>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameSetup;