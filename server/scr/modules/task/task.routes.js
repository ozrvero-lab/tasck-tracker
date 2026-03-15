const express = require("express");
const router = express.Router();
const controller = require("./task.controller");
router.get("/", controller.getTasks);
router.post("/", controller.createTasks);
router.exports = router;