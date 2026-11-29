import mongoose from "mongoose";

const freelancerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    skills: [String],
    contracts: [{
        clientId: String,
        contractTitle: String,
        terms: String,
        amount: Number,
        status: { type: String, default: "Pending" },
        revisionNotes: String
    }],
    withdrawals: [{
        amount: Number,
        payoutMethod: String,
        accountAddress: String,
        status: { type: String, default: "Requested" }
    }],
    submissions: [{
        contractId: String,
        projectTitle: String,
        deliverableLink: String,
        notes: String,
        status: { type: String, default: "Under Review" }
    }]
}, { timestamps: true });

export default mongoose.model("Freelancer", freelancerSchema);