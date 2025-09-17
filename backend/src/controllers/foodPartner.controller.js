// controllers/food.controller.js
const foodModel = require("../models/food.model");

const getFoodsByUser = async (req, res) => {
  try {
    console.log("req.param",req.params.id);
    
    const { id } = req.params; // take userId from URL
    console.log("id",id);
    
    const foods = await foodModel
      .find({ foodPartner: id })
      .populate("foodPartner", "name email"); // optional: get user details

    if (!foods || foods.length === 0) {
      return res.status(404).json({ message: "No foods found for this user" });
    }

    return res.status(200).json({
      message: "Foods fetched successfully",
      foods,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getFoodsByUser };
