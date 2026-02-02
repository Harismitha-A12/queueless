const express = require("express");
const router = express.Router();
const {
  bookToken,
  nextToken
} = require("../controllers/tokenController");

router.post("/book", bookToken);
router.post("/next", nextToken);

module.exports = router;
