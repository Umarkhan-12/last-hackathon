const express = require('express');
const router = express.Router();
const prescriptionController = require('../controllers/prescriptionController');
const authMiddleware = require('../middleware/authMiddleware');

// Base route logic without variable dependency
router.post('/', authMiddleware, (req, res, next) => {
    if (prescriptionController && prescriptionController.createPrescription) {
        return prescriptionController.createPrescription(req, res, next);
    } else {
        return res.status(500).json({ message: "Controller node mounting failed." });
    }
});

module.exports = router;