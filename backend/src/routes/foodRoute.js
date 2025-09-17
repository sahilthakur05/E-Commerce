const express = require("express");
const foodController = require("../controllers/food.controller");
const authMiddleware = require("../middleware/auth.middleware");
const checkRole = require("../middleware/checkRole");
const router = express.Router();
const multer = require('multer')

const upload= multer({
    storage:multer.memoryStorage()
})
router.post(
  "/",
  authMiddleware,
  checkRole(["partner","admin"]),
  upload.single("video"),
  foodController.createFood
);

router.get('/',authMiddleware,checkRole(["user"]),foodController.getFood)

router.post('/like',authMiddleware,checkRole(["user","admin"]),foodController.likeFood)

module.exports = router;
