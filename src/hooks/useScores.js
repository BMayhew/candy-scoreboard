import { useState, useEffect, useCallback, useRef } from 'react';
import { io } from 'socket.io-client';

export function useScores() {
  const [scores, setScores] = useState([]);
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(null);

  useEffect(() => {
    const socket = io(window.location.origin);
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    socket.on('scores:init', ({ teams }) => setScores(teams));
    socket.on('scores:updated', ({ teams }) => setScores(teams));

    return () => socket.disconnect();
  }, []);

  const updateScore = useCallback((teamId, delta) => {
    socketRef.current?.emit('score:update', { teamId, delta });
  }, []);

  const resetScores = useCallback(() => {
    socketRef.current?.emit('scores:reset');
  }, []);

  return { scores, updateScore, resetScores, connected };
}
