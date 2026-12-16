const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    company: {
        type: String,
        required: true
    },

    position: {
        type: String,
        required: true
    },

    location: {
        type: String
    },

    salary: {
        type: String
    },

    status: {
        type: String,
        enum: ["Applied", "Interview", "Selected", "Rejected"],
        default: "Applied"
    },

    appliedDate: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Job", jobSchema);