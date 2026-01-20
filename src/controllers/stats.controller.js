const Transaction = require("../models/Transaction");

exports.getRevenue = async (req, res) => {
  try {
    const data = await Transaction.aggregate([
      { $match: { status: "COMPLETED" } },
      { $group: { _id: "$category", revenue: { $sum: "$amount" } } },
      { $sort: { revenue: -1 } },
      { $project: { _id: 0, category: "$_id", revenue: 1 } },
    ]);

    return res.json(data);
  } catch (e) {
    return res.status(500).json({ message: "Błąd revenue" });
  }
};