import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 254 },
    password: { type: String, required: true },
    disputes: [{
        contractId: String,
        status: { type: String, default: "Pending" },
        resolutionNotes: String
    }],
    supportTickets: [{
        userRole: String,
        issueCategory: String,
        subject: String,
        description: String,
        status: { type: String, default: "Open" }
    }],
    feedbacks: [{
        userRole: String,
        issueCategory: String,
        subject: String,
        description: String,
        createdAt: { type: Date, default: Date.now }
    }]
}, { timestamps: true });

export default mongoose.model("Admin", adminSchema);