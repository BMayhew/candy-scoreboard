const teams = [
  { id: 'blue', name: 'Crunch Bar', color: '#2196F3', logo: '/crunch.svg', score: 0 },
  { id: 'red', name: 'Kit-Kat', color: '#F44336', logo: '/kitkat.svg', score: 0 },
  { id: 'yellow', name: 'Peanut M&Ms', color: '#FFC107', logo: '/mms.svg', score: 0 },
  { id: 'brown', name: 'Snickers', color: '#795548', logo: '/snickers.svg', score: 0 },
];

export function getScores() {
  return teams.map(t => ({ ...t }));
}

export function updateScore(teamId, delta) {
  const team = teams.find(t => t.id === teamId);
  if (!team) return null;
  team.score = Math.max(0, team.score + delta);
  return getScores();
}

export function resetScores() {
  teams.forEach(t => (t.score = 0));
  return getScores();
}
