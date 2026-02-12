const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // VALIDASI
  if (!username || !password) {
    return res.status(400).json({
      message: "Username dan password tidak boleh kosong"
    });
  }

  // LOGIN DUMMY (tanpa database)
  if (username === "jeje" && password === "ti24m") {

    // BUAT TOKEN
    const token = jwt.sign(
      { username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES }
    );

    return res.json({
      message: "Login berhasil",
      token
    });
  }

  res.status(401).json({
    message: "Username atau password salah"
  });
});

module.exports = router;
