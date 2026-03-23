import React from 'react';
 
export function PlayerSlot({ name }) {
  const filled = !!name;
  return (
    <div className={`p-4 rounded-lg text-center font-bold ${
      filled ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-400'
    }`}>
      {filled ? name : 'Empty'}
    </div>
  );
}
