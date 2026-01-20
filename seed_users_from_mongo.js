require("dotenv").config();

const sequelize = require("./src/sequelize");
const User = require("./src/models/User");

const { connectMongo } = require("./src/mongoose");
const Transaction = require("./src/models/Transaction");

(async () => {
  try {
    await connectMongo();
    await sequelize.sync();

    const userIds = await Transaction.distinct("userId");
    userIds.sort((a, b) => a - b);

    for (const id of userIds) {
      await User.upsert({
        id,
        email: `user${id}@test.pl`,
        fullName: `User ${id}`,
      });
    }

    console.log(`OK: dodano ${userIds.length} userów do SQL`);
    process.exit(0);
  } catch (e) {
    console.error("Seed ERROR:", e);
    process.exit(1);
  }
})();
