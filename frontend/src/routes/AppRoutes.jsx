import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Restaurants from "../pages/Restaurants/Restaurants";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import NotFound from "../pages/NotFound/NotFound";
import RestaurantDetails from "../pages/RestaurantDetails/RestaurantDetails";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/restaurants" element={<Restaurants />} />
      <Route path="/restaurants/:id"element={<RestaurantDetails />}
/>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes (can be protected later) */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* 404 Page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;