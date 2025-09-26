const mongoose = require('mongoose');

const filesSchema = new mongoose.Schema({
    fileURL: {
        type: String,
        required: true
    },
    key: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Files', filesSchema);