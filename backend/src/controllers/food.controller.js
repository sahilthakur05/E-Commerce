const foodModel = require("../models/food.model");
const storageService = require("../services/storage.service");
const likeModel = require("../models/likes.model");
const createFood = async (req, res) => {
  console.log("req body:", req.body);
  console.log("req file:", req.file);

  try {
    // Upload file to ImageKit
    const fileUploadeResult = await storageService.uploadFIle(
      req.file.buffer,
      req.file.originalname // use real filename
    );
    console.log("Uploaded file:", fileUploadeResult);

    // Save in MongoDB with uploaded file URL
    const newFood = await foodModel.create({
      name: req.body.name,
      video: fileUploadeResult.url, // ✅ use ImageKit URL
      description: req.body.description,
      foodPartner: req.user?.id || null, // avoid crash if req.user missing
    });

    return res.status(201).json({
      message: "Food created successfully",
      food: newFood,
    });
  } catch (error) {
    console.error("Error creating food:", error);
    return res.status(500).json({ message: "Server error", error });
  }
};
const getFood = async (req, res) => {
  try {
    const foodItems = await foodModel.find({});
    return res.status(200).json({
      message: "food items fetch successfully",
      foodItems,
    });
  } catch (error) {
    console.error("Error fetching food items:", error);
    return res.status(500).json({
      message: "getting some error",
    });
  }
};

const likeFood = async (req, res) => {
  const { foodId } = req.body;
  console.log("foodId", foodId);

  const user = req.user;
  console.log("user", user);
  const isAllreadyLiked = await likeModel.findOne({
    user: user.id,
    food: foodId,
  });

  if (isAllreadyLiked) {
    await likeModel.deleteOne({
      user: user.id,
      food: foodId,
    });
    await foodModel.findByIdAndUpdate(foodId, {
      $inc: { likeCount: -1 },
    });
    return res.status(201).json({
      message: "successfully unlike food",
    });
  }

  const like = await likeModel.create({
    user: user.id,
    food: foodId,
  });
await foodModel.findByIdAndUpdate(foodId, {
  $inc: { likeCount: 1 },
});
  res.status(201).json({
    message: "liked successfully",
    like,
  });
};

module.exports = { createFood, getFood, likeFood };
