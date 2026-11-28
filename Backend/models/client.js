import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
    name: { type: String, required: true },
    industry: { type: String }, // Yeh add kar dein
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    escrowDeposits: [{
        contractId: String,
        amount: Number,
        clientEmail: String,
        status: { type: String, default: "Deposited" }
    }]
}, { timestamps: true });

export default mongoose.model("Client", clientSchema);