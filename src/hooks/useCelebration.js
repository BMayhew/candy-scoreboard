import { useRef, useEffect, useState } from 'react';

let audioCtx = null;
let audioBuffer = null;
let unlocked = false;

function ensureCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

async function loadSound() {
  const ctx = ensureCtx();
  if (audioBuffer) return;
  const response = await fetch('/sounds/achievement-bell.mp3');
  const arrayBuf = await response.arrayBuffer();
  audioBuffer = await ctx.decodeAudioData(arrayBuf);
}

function playCelebration() {
  if (!audioCtx || !audioBuffer || !unlocked) return;
  const source = audioCtx.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(audioCtx.destination);
  source.start();
}

export function unlock() {
  const ctx = ensureCtx();
  if (ctx.state === 'suspended') ctx.resume();
  unlocked = true;
  loadSound();
}

export function useCelebration(scores) {
  const prevRef = useRef(null);
  const [celebrating, setCelebrating] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    loadSound();
  }, []);

  useEffect(() => {
    if (!scores || scores.length === 0) return;

    const prev = prevRef.current;
    if (prev) {
      for (const team of scores) {
        const old = prev.find(t => t.id === team.id);
        if (old && Math.floor(team.score / 100) > Math.floor(old.score / 100)) {
          playCelebration();
          setCelebrating(true);
          clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => setCelebrating(false), 3000);
          break;
        }
      }
    }
    prevRef.current = scores.map(t => ({ id: t.id, score: t.score }));
  }, [scores]);

  return celebrating;
}
