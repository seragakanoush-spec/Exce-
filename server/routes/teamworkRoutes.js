const express = require("express");
const router = express.Router();
const { addComment, getComments } = require("../controllers/teamworkController");

router.get("/comments", getComments);
router.post("/comments", addComment);

module.exports = router;