"use client";
import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc, onSnapshot, updateDoc, DocumentData } from "firebase/firestore";
import type { GameData, PlayerId, EyeFace, MouthFace, DiceState, DieKey } from "@/types/game";

import GameSetup from "@/components/GameSetup";
import StatusOverlay from "@/components/StatusOverlay";
import PlayerArea from "@/components/PlayerArea";
import Die from "@/components/Die";

// --- Constants and Helpers ---
const EYE_FACES: EyeFace[] = ['open', 'wink', 'happy', 'dizzy', 'left', 'closed'];
const MOUTH_FACES: MouthFace[] = ['smile', 'frown', 'open', 'grin', 'straight', 'tongue'];

const getRandomFace = (type: 'eye' | 'mouth'): EyeFace | MouthFace => {
  const faces = type === 'eye' ? EYE_FACES : MOUTH_FACES;
  return faces[Math.floor(Math.random() * faces.length)];
};

const generateUniqueId = (): string => Math.random().toString(36).substring(2, 8).toUpperCase();

// --- Main Page Component ---
export default function HomePage() {
  const [gameId, setGameId] = useState<string | null>(null);
  const [gameData, setGameData] = useState<GameData | null>(null);
  const [localPlayerId, setLocalPlayerId] = useState<PlayerId | null>(null);

  useEffect(() => {
    if (!gameId) return;

    const gameRef = doc(db, "games", gameId);
    const unsubscribe = onSnapshot(gameRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data() as GameData;
        setGameData(data);
        // De-coupled win check from the snapshot listener to prevent race conditions
      } else {
        alert("Game not found or has been deleted.");
        setGameId(null);
        setGameData(null);
      }
    });

    return () => unsubscribe(); // Cleanup listener on unmount
  }, [gameId]);

  const handleCreateGame = async (): Promise<string> => {
    const newGameId = generateUniqueId();
    setGameId(newGameId);
    setLocalPlayerId('player1');
    const initialDice: DiceState = {
      leftEye: getRandomFace('eye') as EyeFace,
      rightEye: getRandomFace('eye') as EyeFace,
      mouth: getRandomFace('mouth') as MouthFace,
    };
    const newGameData: GameData = {
      players: {
        player1: { connected: true, dice: initialDice },
        player2: { connected: false, dice: initialDice },
      },
      targetFace: {
        leftEye: getRandomFace('eye') as EyeFace,
        rightEye: getRandomFace('eye') as EyeFace,
        mouth: getRandomFace('mouth') as MouthFace,
      },
      status: 'waiting',
      winner: null,
      scores: { player1: 0, player2: 0 },
      roundStarter: 'player1'
    };
    await setDoc(doc(db, "games", newGameId), newGameData);
    return newGameId;
  };

  const handleJoinGame = async (idToJoin: string) => {
    if (!idToJoin) return alert("Please enter a Game ID.");
    const gameRef = doc(db, "games", idToJoin);
    const gameSnap = await getDoc(gameRef);
    if (!gameSnap.exists()) return alert("Game not found!");
    
    const data = gameSnap.data() as GameData;
    if (data.players.player2.connected) return alert("Game is full!");
    
    await updateDoc(gameRef, {
      'players.player2.connected': true,
      status: 'active',
    });
    setLocalPlayerId('player2');
    setGameId(idToJoin);
  };
  
  const handleRollDie = async (dieKey: DieKey) => {
    if (!gameData || gameData.status !== 'active' || !localPlayerId) return;
    
    const newFace = dieKey.includes('Eye') ? getRandomFace('eye') : getRandomFace('mouth');
    const updatePath = `players.${localPlayerId}.dice.${dieKey}`;
    
    // Create a temporary updated data object to check for a win immediately
    const tempGameData = JSON.parse(JSON.stringify(gameData));
    tempGameData.players[localPlayerId].dice[dieKey] = newFace;

    // Check for win condition based on this prospective roll
    const myDice = tempGameData.players[localPlayerId].dice;
    const { targetFace } = tempGameData;

    if (myDice.leftEye === targetFace.leftEye && myDice.rightEye === targetFace.rightEye && myDice.mouth === targetFace.mouth) {
      const newScore = gameData.scores[localPlayerId] + 1;
      await updateDoc(doc(db, "games", gameId!), {
        [updatePath]: newFace,
        status: 'roundOver',
        winner: localPlayerId,
        [`scores.${localPlayerId}`]: newScore,
      });
    } else {
      // If not a win, just update the die
      await updateDoc(doc(db, "games", gameId!), { [updatePath]: newFace });
    }
  };
  
  const handleNextRound = async () => {
    if (!gameData) return;
    const nextStarter = gameData.roundStarter === 'player1' ? 'player2' : 'player1';
    await updateDoc(doc(db, "games", gameId!), {
      targetFace: {
        leftEye: getRandomFace('eye'),
        rightEye: getRandomFace('eye'),
        mouth: getRandomFace('mouth'),
      },
      status: 'active',
      winner: null,
      roundStarter: nextStarter,
    });
  };

  if (!gameId || !gameData) {
    return <GameSetup onCreate={handleCreateGame} onJoin={handleJoinGame} />;
  }

  const opponentPlayerId = localPlayerId === 'player1' ? 'player2' : 'player1';
  
  return (
    <div>
      <StatusOverlay 
        status={gameData.status} 
        winner={gameData.winner} 
        localPlayerId={localPlayerId}
        onNextRound={handleNextRound}
        roundStarter={gameData.roundStarter}
        gameId={gameId}
      />
      
      <PlayerArea
        name="Opponent"
        score={gameData.scores[opponentPlayerId]}
        dice={gameData.players[opponentPlayerId].dice}
        isLocalPlayer={false}
      />

      <div className="target-card-area">
        <h2>Match This Face!</h2>
        <div className="target-card">
          <div className="face-layout-container">
            <div className="eyes-container">
              <Die type="eye" face={gameData.targetFace.leftEye} isLocal={false} onRoll={()=>{}} dieKey="leftEye" />
              <Die type="eye" face={gameData.targetFace.rightEye} isLocal={false} onRoll={()=>{}} dieKey="rightEye" />
            </div>
            <div className="mouth-container">
              <Die type="mouth" face={gameData.targetFace.mouth} isLocal={false} onRoll={()=>{}} dieKey="mouth" />
            </div>
          </div>
        </div>
      </div>

      <PlayerArea
        name="You"
        score={gameData.scores[localPlayerId!]}
        dice={gameData.players[localPlayerId!].dice}
        isLocalPlayer={true}
        onRollDie={handleRollDie}
      />
    </div>
  );
}