import React from 'react';
import { PlayerSlot } from './PlayerSlot';
import { CountdownTimer } from './CountdownTimer';
 
const players = ['Player 1', 'Player 2', null, null];
 
export function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-3xl font-bold">Game Lobby</h1>
      <CountdownTimer />
      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        {players.map((name, i) => (
          <PlayerSlot key={i} name={name} />
        ))}
      </div>
    </div>
  );
}
