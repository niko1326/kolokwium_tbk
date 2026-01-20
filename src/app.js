require("dotenv").config();

const express = require("express");
const app = express();

const { connectMongo } = require("./mongoose");
const sequelize = require("./sequelize");

const logger = require("./middlewares/logger");

const maintenanceRoutes = require("./routes/maintenance.routes");
const statsRoutes = require("./routes/stats.routes");
const usersRoutes = require("./routes/users.routes");

app.use(express.json());
app.use(logger);

app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/users", usersRoutes);

app.get("/", (req, res) => res.send("OK"));

async function start() {
  try {
    await connectMongo();

    await sequelize.authenticate();
    await sequelize.sync();
    console.log("SQL connected");

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  } catch (e) {
    console.error("START ERROR:", e);
    process.exit(1);
  }
}

start();