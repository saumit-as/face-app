import React from 'react';
import type { GameData, PlayerId } from '@/types/game';

interface StatusOverlayProps {
  status: GameData['status'];
  winner: PlayerId | null;
  localPlayerId: PlayerId | null;
  roundStarter: PlayerId;
  onNextRound: () => void;
  gameId: string;
}

const StatusOverlay: React.FC<StatusOverlayProps> = ({ status, winner, localPlayerId, onNextRound, roundStarter, gameId }) => {
  if (status === 'active' || !localPlayerId) return null;
  
  let message = 'Loading...';
  if (status === 'waiting') message = 'Waiting for opponent...';
  if (status === 'roundOver') {
    message = winner === localPlayerId ? "🎉 You Win This Round! 🎉" : "You Lost This Round...";
  }

  const canStartNext = roundStarter === localPlayerId;

  return (
    <div className="game-overlay">
      <div className="overlay-box" style={{color: status === 'roundOver' ? '#333' : '#333'}}>
        <h2>{message}</h2>
        <h2>{gameId}</h2>
        {status === 'roundOver' && (
          canStartNext ? (
            <button onClick={onNextRound}>Next Round</button>
          ) : (
            <p>Waiting for opponent to start...</p>
          )
        )}
      </div>
    </div>
  );
};

export default StatusOverlay;