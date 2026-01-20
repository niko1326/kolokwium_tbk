const User = require("../models/User");
const Transaction = require("../models/Transaction");

exports.getUserDetails = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ message: "Złe id" });

    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: "Nie znaleziono użytkownika" });

    const history = await Transaction.find({ userId: id })
      .sort({ date: -1 })
      .limit(5)
      .lean();

    return res.json({ user, history });
  } catch (e) {
    return res.status(500).json({ message: "Błąd user details" });
  }
};