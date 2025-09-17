// creat sever here

const express = require("express");
const cookie = require("cookie-parser");
const authRout = require('./routes/authRoute')
const foodRout = require('./routes/foodRoute')
const foodPartnerRout = require('./routes/foodPartner.route')
const cors = require('cors')
const app = express();
app.use(cookie());
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173", // your React app URL
    credentials: true, // allow cookies
  })
);

// test route
app.get("/", (req, res) => {
  res.send("hello world");
});

app.use('/api/auth',authRout)
app.use('/api/food',foodRout)
app.use("/api/profile/",foodPartnerRout);

module.exports = app;
