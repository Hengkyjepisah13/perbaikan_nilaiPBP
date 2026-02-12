const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/produk", authMiddleware, (req, res) => {
  res.json({
    message: "Data produk berhasil diakses",
    user: req.user
  });
});

router.post("/produk", authMiddleware, (req, res) => {
  const { nama, harga } = req.body;

  if (!nama || harga === undefined) {
    return res.status(400).json({
      message: "Nama dan harga wajib diisi"
    });
  }

  if (harga < 0) {
    return res.status(400).json({
      message: "Harga tidak boleh negatif"
    });
  }

  res.json({
    message: "Produk berhasil ditambahkan"
  });
});

module.exports = router;
