import express from "express";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add Money
router.post("/add", protect, async (req, res) => {
  const { amount } = req.body;

  const user = await User.findById(req.user);
  user.balance += amount;
  await user.save();

  await Transaction.create({
    userId: user._id,
    type: "credit",
    amount,
    description: "Amount Added",
  });

  res.json(user);
});

// Send Money
router.post("/send", protect, async (req, res) => {
  const { receiverEmail, amount } = req.body;

  const sender = await User.findById(req.user);
  const receiver = await User.findOne({ email: receiverEmail });

  if (!receiver)
    return res.status(404).json({ message: "Receiver not found" });

  if (sender.balance < amount)
    return res.status(400).json({ message: "Insufficient balance" });

  sender.balance -= amount;
  receiver.balance += amount;

  await sender.save();
  await receiver.save();

  // Sender transaction
  await Transaction.create({
    userId: sender._id,
    type: "debit",
    amount,
    description: `Sent to ${receiver.name}`,
  });

  // Receiver transaction
  await Transaction.create({
    userId: receiver._id,
    type: "credit",
    amount,
    description: `Received from ${sender.name}`,
  });

  res.json({ sender, receiver });
});

// Get user history
router.get("/history", protect, async (req, res) => {
  const tx = await Transaction.find({ userId: req.user });
  res.json(tx);
});

export default router;
