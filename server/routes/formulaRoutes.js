const express = require("express");
const router = express.Router();
const { calculateFormula } = require("../controllers/formulaController");

router.post("/", calculateFormula);

module.exports = router;