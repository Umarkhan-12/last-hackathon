// backend/controllers/prescriptionController.js

const createPrescription = async (req, res) => {
    try {
        const { patientId, symptoms, diagnosis } = req.body;

        if (!patientId || !symptoms || !diagnosis) {
            return res.status(400).json({ message: "All clinical fields are required." });
        }

        const newPrescription = {
            patient: patientId,
            symptoms,
            diagnosis,
            aiAnalysis: {
                riskLevel: symptoms.toLowerCase().includes('chest pain') ? 'High' : 'Low',
                suggestedTests: ['Complete Blood Count (CBC)', 'ECG'],
                urduExplanation: 'Ahtiyat karein aur doctor ki di gayi hidayat par sakhti se amal karein.'
            }
        };

        return res.status(201).json({
            message: "Prescription successfully generated via secure node",
            data: newPrescription
        });
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error in AI Prescription Node" });
    }
};

// Yeh line ensure karein
module.exports = { createPrescription };