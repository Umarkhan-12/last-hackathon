const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'doctor', 'receptionist', 'patient'],
        required: true
    },
    subscriptionPlan: {
        type: String,
        enum: ['free', 'pro'],
        default: 'free' // SaaS layer simulation ke liye
    }
}, { timestamps: true });

// Password hashing before saving to database (Security feature)
UserSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

module.exports = mongoose.model('User', UserSchema);