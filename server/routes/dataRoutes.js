const express = require("express");
const router = express.Router();
const { getDataTable, setDataTable } = require("../controllers/dataController");

router.get("/", getDataTable);
router.post("/", setDataTable);

module.exports = router;