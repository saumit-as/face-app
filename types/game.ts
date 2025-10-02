    // All possible face names for strong typing
export type EyeFace = 'open' | 'wink' | 'happy' | 'dizzy' | 'left' | 'closed';
export type MouthFace = 'smile' | 'frown' | 'open' | 'grin' | 'straight' | 'tongue';

// The key for each die type
export type DieKey = 'leftEye' | 'rightEye' | 'mouth';

// The ID for each player
export type PlayerId = 'player1' | 'player2';

// The structure for the three dice
export interface DiceState {
  leftEye: EyeFace;
  rightEye: EyeFace;
  mouth: MouthFace;
}

// The structure for a single player's state
export interface PlayerState {
  connected: boolean;
  dice: DiceState;
}

// The complete structure for the game data stored in Firestore
export interface GameData {
  players: {
    player1: PlayerState;
    player2: PlayerState;
  };
  targetFace: DiceState;
  status: 'waiting' | 'active' | 'roundOver';
  winner: PlayerId | null;
  scores: {
    player1: number;
    player2: number;
  };
  roundStarter: PlayerId;
}