// app.js
const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// ─── Database setup (still needed globally) ───────────────────────────────
const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');

const dbFile = path.join(__dirname, 'data/ids.json');
const adapter = new JSONFile(dbFile);
const db = new Low(adapter);

// Initialize database if it doesn't exist
(async () => {
  await db.read();
  db.data ||= { ids: [] };
  await db.write();
})();

// ─── Middleware ────────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── Routes ────────────────────────────────────────────────────────────────
// All routes are now handled in routes/id.routes.js
const idRoutes = require('./routes/id.routes');
app.use('/', idRoutes);

// ─── 404 handler ───────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// ─── Start server ──────────────────────────────────────────────────────────
app.listen(port, () => {
  console.log(`SecureID running → http://localhost:${port}`);
});