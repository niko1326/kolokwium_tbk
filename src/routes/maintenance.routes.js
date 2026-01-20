const express = require("express");
const router = express.Router();
const c = require("../controllers/maintenance.controller");

router.put("/fix-dates", c.fixDates);

module.exports = router;