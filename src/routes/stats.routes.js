const express = require("express");
const router = express.Router();
const c = require("../controllers/stats.controller");

router.get("/revenue", c.getRevenue);

module.exports = router;