import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import Home from "../pages/general/Home";
import FoodParnter from "../pages/food-partner/FoodParnter";
import Profile from "../pages/foodPartnerProfile/profile"

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<Register />} />
        <Route path="/user/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/create-food" element={<FoodParnter />} />
        <Route path="/profile/:id" element={<Profile />} /> {/* 👈 New route */}
      </Routes>
    </Router>
  );
};

export default AppRoutes;
