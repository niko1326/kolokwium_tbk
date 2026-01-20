const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    userId: { type: Number, required: true },
    amount: { type: Number, required: true },
    status: { type: String, required: true },
    category: { type: String, required: true },
    date: { type: mongoose.Schema.Types.Mixed, required: true }, // na start bywa string
  },
  { collection: "transactions" }
);

module.exports = mongoose.model("Transaction", transactionSchema);