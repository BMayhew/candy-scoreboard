import '../styles/manager.css';

const DELTAS = [1, 5, 10];

export default function ScoreControl({ team, onUpdate }) {
  return (
    <div className="score-control" style={{ '--team-color': team.color }}>
      <div className="score-control-header">{team.name}</div>
      <div className="score-control-body">
        <div className="score-btn-group">
          {DELTAS.map((d) => (
            <button key={-d} className="score-btn minus" onClick={() => onUpdate(team.id, -d)}>
              −{d}
            </button>
          ))}
        </div>
        <span className="score-control-value">{team.score}</span>
        <div className="score-btn-group">
          {DELTAS.map((d) => (
            <button key={d} className="score-btn plus" onClick={() => onUpdate(team.id, d)}>
              +{d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
