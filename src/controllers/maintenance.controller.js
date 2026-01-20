const Transaction = require("../models/Transaction");

exports.fixDates = async (req, res) => {
  try {
    const result = await Transaction.collection.updateMany(
      { date: { $type: "string" } },
      [
        {
          $set: {
            date: { $toDate: "$date" },
          },
        },
      ]
    );

    await Transaction.collection.createIndex({ category: 1 });

    return res.json({
      matched: result.matchedCount ?? result.n,
      modified: result.modifiedCount ?? result.nModified,
      index: "category_1",
      message: "Daty naprawione + indeks na category założony",
    });
  } catch (e) {
    return res.status(500).json({ message: "Błąd fix-dates" });
  }
};