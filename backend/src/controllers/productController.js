import { getDB, saveDB } from '../utils/storage.js';

export const getProducts = (req, res) => {
  const db = getDB();
  return res.json({
    success: true,
    products: db.products || []
  });
};

export const updateProduct = (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const db = getDB();

  if (!db.products) db.products = [];
  const index = db.products.findIndex(p => p.id === id || p.slug === id);

  if (index === -1) {
    db.products.push({ id, ...updates });
  } else {
    db.products[index] = { ...db.products[index], ...updates };
  }

  saveDB(db);
  return res.json({ success: true, message: "Product saved." });
};
