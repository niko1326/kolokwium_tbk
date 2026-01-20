const express = require("express");
const router = express.Router();
const c = require("../controllers/users.controller");

router.get("/:id/details", c.getUserDetails);

module.exports = router;