const mongoose = require('mongoose');

const forgotPasswordSchema = new mongoose.Schema({
    id: {
        type: String, // UUID as string
        required: true,
        unique: true
    },
    active: {
        type: Boolean,
        default: true
    },
    expiresby: {
        type: Date,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Forgotpassword', forgotPasswordSchema);