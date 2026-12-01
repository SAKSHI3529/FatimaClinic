import { getDB, saveDB } from '../utils/storage.js';

export const getTreatments = (req, res) => {
  const db = getDB();
  return res.json({
    success: true,
    treatments: db.treatments || []
  });
};

export const updateTreatment = (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const db = getDB();

  if (!db.treatments) db.treatments = [];
  const index = db.treatments.findIndex(t => t.id === id || t.slug === id);

  if (index === -1) {
    db.treatments.push({ id, ...updates });
  } else {
    db.treatments[index] = { ...db.treatments[index], ...updates };
  }

  saveDB(db);
  return res.json({ success: true, message: "Treatment saved." });
};
