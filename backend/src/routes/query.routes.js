const express = require("express");
const { createQuery } = require("../controllers/query.controller");

const router = express.Router();

router.post("/", createQuery);

module.exports = router;