import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { getScores, updateScore, resetScores } from './scoreState.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const server = createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

// Log all requests
app.use((req, _res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Serve built frontend
app.use(express.static(join(__dirname, '..', 'dist')));

// SPA fallback
app.get('*', (_req, res) => {
  res.sendFile(join(__dirname, '..', 'dist', 'index.html'));
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.emit('scores:init', { teams: getScores() });

  socket.on('score:update', ({ teamId, delta }) => {
    const scores = updateScore(teamId, delta);
    if (scores) {
      io.emit('scores:updated', { teams: scores });
    }
  });

  socket.on('scores:reset', () => {
    const scores = resetScores();
    io.emit('scores:updated', { teams: scores });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = 8080;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Scoreboard server running on http://localhost:${PORT}`);
});
