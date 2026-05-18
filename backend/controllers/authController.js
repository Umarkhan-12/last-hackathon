const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// 1. User Register (Naya Account Banane Ke Liye)
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Check agar user pehle se mojud hai
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists with this email!' });
        }

        // Naya user create karein
        user = new User({ name, email, password, role });
        await user.save();

        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 2. User Login (Secure JWT Token Generation)
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials (Email not found)' });
        }

        // Match Password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials (Wrong Password)' });
        }

        // Generate Premium JWT Token containing User ID and Role
        const token = jwt.sign(
            { id: user._id, role: user.role, plan: user.subscriptionPlan },
            process.env.JWT_SECRET || 'supersecretkey_unique_to_umar_2026',
            { expiresIn: '1d' } // Token 1 din tak valid rahega
        );

        // Response send karein (Frontend isi data se user role handle karega)
        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                plan: user.subscriptionPlan
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};