const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient', // Patient model ke sath connection [cite: 174]
        required: true
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Doctor (User) model ke sath connection [cite: 175]
        required: true
    },
    date: {
        type: Date,
        required: true // Appointment ki tareeq aur waqt [cite: 176]
    },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
        default: 'Pending' // Default status hamesha pending hoga [cite: 94, 177]
    }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', AppointmentSchema);