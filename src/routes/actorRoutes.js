const express = require("express");
const router = express.Router();

const actorController = require("../controllers/actorController");

router.post("/add-actor", actorController.addActor);

module.exports = router;
