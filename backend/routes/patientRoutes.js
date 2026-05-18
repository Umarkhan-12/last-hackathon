const express = require('express');
const router = express.Router();

// Temporary clean routes for hackathon bypass
router.get('/', (req, res) => {
    res.json({ message: "Patient route working fine" });
});

router.post('/', (req, res) => {
    res.json({ message: "Patient route working fine" });
});

module.exports = router;