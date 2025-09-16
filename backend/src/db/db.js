const mongoose = require("mongoose");

// mongodb+srv://sahil:<db_password>@cluster0.airdpu4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

function connectDB() {
  mongoose
    .connect(
      "mongodb+srv://sahil:sahil2003@cluster0.airdpu4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
    )
    .then(() => {
      console.log("MongoDB Connected");
    })
    .catch((err) => {
      console.log("MongoDB Connection Error", err);
    });
}
module.exports = connectDB