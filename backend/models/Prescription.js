const mongoose = require('mongoose');

const PrescriptionSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient', // Patient ke sath link [cite: 180]
        required: true
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Doctor ke sath link [cite: 181]
        required: true
    },
    symptoms: {
        type: String,
        required: true // Doctor jo symptoms enter karega [cite: 113]
    },
    diagnosis: {
        type: String,
        required: true // Doctor ka main diagnosis [cite: 35]
    },
    medicines: [
        {
            name: { type: String, required: true }, // Dawai ka naam [cite: 97]
            dosage: { type: String, required: true }, // Din mein kitni baar leni hai [cite: 98]
            duration: { type: String, required: true } // Kitne dinon tak leni hai
        }
    ],
    doctorNotes: {
        type: String // Doctor ki apni normal hidayat [cite: 99]
    },
    // Unique AI Layer: Ye data sab se alag hoga
    aiAnalysis: {
        suggestedTests: [String], // AI ke mutabiq mazeed test [cite: 120]
        riskLevel: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' }, // Risk flag [cite: 119]
        urduExplanation: { type: String } // AI ka generate kiya hua Roman Urdu/Urdu text patient ke liye [cite: 123, 126]
    }
}, { timestamps: true }); // Auto-timestamp tracking ke liye [cite: 107, 184]

module.exports = mongoose.model('Prescription', PrescriptionSchema);