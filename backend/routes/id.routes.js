// routes/id.routes.js
const express = require('express');
const router = express.Router();
const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const qrcode = require('qrcode');
const path = require('path');

const dbFile = path.join(__dirname, '../data/ids.json');
const adapter = new JSONFile(dbFile);
const db = new Low(adapter);

(async () => {
  await db.read();
  db.data ||= { ids: [] };
  await db.write();
})();

// GET home → redirect to create
router.get('/', (req, res) => res.redirect('/create'));

// GET create page
router.get('/create', (req, res) => {
  res.render('create', { title: 'Create New ID', message: null });
});

// POST create ID (API)
router.post('/api/create', async (req, res) => {
  try {
    const {
      fullName, role, department, empId,
      expiry, theme = 'modern-gradient', photoUrl = ''
    } = req.body;

    if (!fullName || !empId) {
      return res.status(400).json({ error: 'Full Name and Employee ID are required' });
    }

    const qrData = `ID:\( {empId}|NAME: \){fullName}|ROLE:\( {role || ''}|EXP: \){expiry || ''}`;
    const qrCodeDataUrl = await qrcode.toDataURL(qrData, { width: 220 });

    const newId = {
      id: Date.now().toString(),
      fullName,
      role: role || '—',
      department: department || '—',
      empId,
      expiry: expiry || '—',
      theme,
      photoUrl,
      createdAt: new Date().toISOString(),
      qrCodeDataUrl
    };

    db.data.ids.push(newId);
    await db.write();

    res.json({ success: true, id: newId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET dashboard
router.get('/dashboard', async (req, res) => {
  await db.read();
  const ids = db.data.ids || [];
  res.render('dashboard', {
    title: 'Dashboard',
    ids: ids.reverse()   // newest first
  });
});

// GET documentation
router.get('/documentation', (req, res) => {
  res.render('documentation', { title: 'Documentation' });
});

module.exports = router;