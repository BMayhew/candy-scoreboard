import { useScores } from '../hooks/useScores.js';
import ScoreControl from './ScoreControl.jsx';
import '../styles/manager.css';

export default function ManagerView() {
  const { scores, updateScore, resetScores, connected } = useScores();

  return (
    <div className="manager">
      <div className="manager-header">
        <h1>Score Manager</h1>
        <span className={`status ${connected ? 'on' : 'off'}`}>
          {connected ? 'Connected' : 'Disconnected'}
        </span>
      </div>
      <div className="manager-list">
        {scores.map(team => (
          <ScoreControl key={team.id} team={team} onUpdate={updateScore} />
        ))}
      </div>
      <button className="reset-btn" onClick={resetScores}>Reset All Scores</button>
    </div>
  );
}
