"use client";
import { useState } from 'react';
import type { DieKey } from '@/types/game';

interface DieProps {
  type: 'eye' | 'mouth';
  face: string;
  isLocal: boolean;
  onRoll: (dieKey: DieKey) => void;
  dieKey: DieKey;
}

const Die: React.FC<DieProps> = ({ type, face, isLocal, onRoll, dieKey }) => {
  const [isRolling, setIsRolling] = useState(false);
  const svgId = `#${type}-${face}`;

  const handleRoll = () => {
    if (!isLocal || isRolling) return;
    
    setIsRolling(true);
    // onRoll is called after the animation timeout
    setTimeout(() => {
      onRoll(dieKey);
      setIsRolling(false);
    }, 500);
  };

  return (
    <div className={`die ${isRolling ? 'rolling' : ''}`} onClick={handleRoll}>
      <svg viewBox="0 0 100 100" style={{ width: '60%', height: '60%' }}>
        <use href={svgId} />
      </svg>
    </div>
  );
};

export default Die;