const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const checkRole = require("../middleware/checkRole");
const foodPartnerController = require("../controllers/foodPartner.controller");

router.get(
  "/:id",
  authMiddleware,
  checkRole(["user","admin","partner"]),
  foodPartnerController.getFoodsByUser
);

module.exports = router;
