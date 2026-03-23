import React, { useState, useEffect } from 'react';
 
export function CountdownTimer() {
  const [seconds, setSeconds] = useState(300);
 
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);
 
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
 
  const colour =
    seconds <= 60  ? 'text-red-500' :
    seconds <= 180 ? 'text-yellow-500' :
                     'text-green-500';
 
  return (
    <div className={`text-5xl font-mono font-bold ${colour}`}>
      {mins}:{secs}
    </div>
  );
}
