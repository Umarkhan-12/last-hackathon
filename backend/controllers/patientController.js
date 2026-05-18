const Patient = require('../models/Patient');

// 1. Add New Patient (Create)
exports.addPatient = async (req, res) => {
    try {
        const { name, age, gender, contact } = req.body;

        // Naya patient object banana aur req.user.id (jo login token se aayegi) attach karna
        const newPatient = new Patient({
            name,
            age,
            gender,
            contact,
            createdBy: req.user.id 
        });

        const savedPatient = await newPatient.save();
        res.status(201).json({ message: 'Patient registered successfully!', data: savedPatient });
    } catch (error) {
        res.status(500).json({ message: 'Error adding patient', error: error.message });
    }
};

// 2. Get All Patients (Read All)
exports.getAllPatients = async (req, res) => {
    try {
        // .populate('createdBy', 'name role') se hamy ye bhi pata chalega ke kisne add kiya tha
        const patients = await Patient.find().populate('createdBy', 'name role');
        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching patients', error: error.message });
    }
};

// 3. Get Single Patient by ID (Read One)
exports.getPatientById = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id).populate('createdBy', 'name role');
        if (!patient) return res.status(404).json({ message: 'Patient not found' });
        res.json(patient);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching patient details', error: error.message });
    }
};

// 4. Update Patient Details (Update)
exports.updatePatient = async (req, res) => {
    try {
        const updatedPatient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true } // Taake updated data return ho aur validation check ho
        );
        if (!updatedPatient) return res.status(404).json({ message: 'Patient not found' });
        res.json({ message: 'Patient records updated!', data: updatedPatient });
    } catch (error) {
        res.status(500).json({ message: 'Error updating patient', error: error.message });
    }
};

// 5. Delete Patient (Delete)
exports.deletePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);
        if (!patient) return res.status(404).json({ message: 'Patient not found' });
        res.json({ message: 'Patient profile deleted successfully from system' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting patient', error: error.message });
    }
};