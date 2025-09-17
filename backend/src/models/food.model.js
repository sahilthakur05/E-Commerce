const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    video: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    foodPartner: {
      type: mongoose.Schema.Types.ObjectId, // 👈 reference type
      ref: "user", // 👈 model name (must match userModel)
      required: true,
    },
    likeCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const foodModel = mongoose.model("food", foodSchema);
module.exports = foodModel;
