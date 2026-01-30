import { useEffect, useRef, useState } from 'react';
import '../styles/projector.css';

const EMOJIS = ['🍬', '🍭', '🔥', '🎉', '💥', '⚡', '🏆', '💯', '🚀', '✨', '🎯', '👑'];

function pickRandom(arr, n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(arr[Math.floor(Math.random() * arr.length)]);
  return out;
}

export default function TeamCard({ team, isLeading }) {
  const [animate, setAnimate] = useState(false);
  const [emojis, setEmojis] = useState([]);
  const prevScore = useRef(team.score);

  useEffect(() => {
    if (team.score !== prevScore.current) {
      prevScore.current = team.score;
      setAnimate(true);
      setEmojis(pickRandom(EMOJIS, 8).map((e, i) => ({
        char: e,
        id: Date.now() + i,
        x: Math.random() * 160 - 80,
        y: -(Math.random() * 120 + 40),
        rot: Math.random() * 360,
      })));
      const t = setTimeout(() => { setAnimate(false); setEmojis([]); }, 1200);
      return () => clearTimeout(t);
    }
  }, [team.score]);

  return (
    <div className={`team-card ${animate ? 'pulse' : ''} ${isLeading ? 'leading' : ''}`} style={{ '--team-color': team.color }}>
      <div className="team-name">{team.name}</div>
      <div className="team-score">{team.score}</div>
      {emojis.map(e => (
        <span
          key={e.id}
          className="emoji-burst"
          style={{
            '--ex': `${e.x}px`,
            '--ey': `${e.y}px`,
            '--er': `${e.rot}deg`,
          }}
        >{e.char}</span>
      ))}
    </div>
  );
}
