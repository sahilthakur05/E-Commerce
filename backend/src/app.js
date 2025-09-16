// creat sever here

const express = require("express");
const cookie = require("cookie-parser");
const authRout = require('./routes/authRoute')
const app = express();
app.use(cookie());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("hello world");
});

app.use('/api/auth',authRout)

module.exports = app;
