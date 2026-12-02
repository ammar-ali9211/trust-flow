import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 50 },
    industry: { type: String, trim: true }, // Yeh add kar dein
    email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 254 },
    password: { type: String, required: true },
    escrowDeposits: [{
        contractId: String,
        amount: Number,
        clientEmail: String,
        status: { type: String, default: "Deposited" }
    }]
}, { timestamps: true });

export default mongoose.model("Client", clientSchema);