import { useRef, useEffect } from 'react';
import { useScores } from '../hooks/useScores.js';
import { useCelebration, unlock } from '../hooks/useCelebration.js';
import TeamCard from './TeamCard.jsx';
import '../styles/projector.css';

const HYPE_PHRASES = [
  "that's a dub",
  "let em cook",
  "goated",
  "that's a w",
  "let's goooo",
  "clutch",
  "built different",
  "GGs",
];

export default function ProjectorView() {
  const { scores, connected } = useScores();
  const celebrating = useCelebration(scores);
  const phraseRef = useRef(HYPE_PHRASES[0]);
  const wasCelebratingRef = useRef(false);
  const celebKeyRef = useRef(0);
  const maxScore = Math.max(...scores.map(t => t.score), 0);

  // Unlock audio on first user interaction anywhere
  useEffect(() => {
    const handler = () => { unlock(); window.removeEventListener('click', handler); };
    window.addEventListener('click', handler);
    return () => window.removeEventListener('click', handler);
  }, []);

  // Only pick a new phrase when celebration first starts
  if (celebrating && !wasCelebratingRef.current) {
    phraseRef.current = HYPE_PHRASES[Math.floor(Math.random() * HYPE_PHRASES.length)];
    celebKeyRef.current++;
  }
  wasCelebratingRef.current = celebrating;

  return (
    <div className="projector">
      {!connected && <div className="projector-disconnected">Reconnecting...</div>}
      <div className="candy-cup-title">
        <span className="candy-cup-icon">🍬</span>
        <h1 className="candy-cup-text">Candy Cup</h1>
        <span className="candy-cup-icon">🍭</span>
      </div>
      {celebrating && (
        <div className="celebration-overlay" key={celebKeyRef.current}>
          <div className="celebration-burst" />
          <div className="celebration-content">
            <div className="celebration-trophy">🏆</div>
            <div className="celebration-title">{phraseRef.current}</div>
            <div className="celebration-sparkles">✨🍬🎉🍭✨</div>
          </div>
        </div>
      )}
      <div className="projector-grid">
        {scores.map(team => (
          <TeamCard key={team.id} team={team} isLeading={maxScore > 0 && team.score === maxScore} />
        ))}
      </div>
    </div>
  );
}
