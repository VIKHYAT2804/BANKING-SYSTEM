import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  type: String, // "credit" or "debit"
  amount: Number,
  description: String,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Transaction", transactionSchema);
