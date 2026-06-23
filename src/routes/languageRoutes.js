const express = require("express");
const router = express.Router();

const languageController = require("../controllers/languageController");

router.post("/add-language", languageController.addLanguage);

module.exports = router;
