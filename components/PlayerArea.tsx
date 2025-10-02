import React from 'react';
import Die from './Die';
import type { DiceState, DieKey } from '@/types/game';

interface PlayerAreaProps {
  name: string;
  score: number;
  dice: DiceState;
  isLocalPlayer: boolean;
  onRollDie?: (dieKey: DieKey) => void;
}

const PlayerArea: React.FC<PlayerAreaProps> = ({ name, score, dice, isLocalPlayer, onRollDie }) => (
  <div className={`player-area ${isLocalPlayer ? 'local-player' : ''}`}>
    <h3>{name}</h3>
    <div className="dice-container">
      <div className="face-layout-container">
        <div className="eyes-container">
          <Die type="eye" face={dice.leftEye} isLocal={isLocalPlayer} onRoll={onRollDie!} dieKey="leftEye" />
          <Die type="eye" face={dice.rightEye} isLocal={isLocalPlayer} onRoll={onRollDie!} dieKey="rightEye" />

        </div>
        <div className="mouth-container">
          <Die type="mouth" face={dice.mouth} isLocal={isLocalPlayer} onRoll={onRollDie!} dieKey="mouth" />

        </div>
      </div>
    </div>
    <div className="score">Score: <span>{score}</span></div>
  </div>
);

export default PlayerArea;