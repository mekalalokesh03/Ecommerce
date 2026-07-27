import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Restaurants from "../pages/Restaurants/Restaurants";
import RestaurantDetails from "../pages/RestaurantDetails/RestaurantDetails";
import Cart from "../pages/Cart/Cart";
import Orders from "../pages/Orders/Orders";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import NotFound from "../pages/NotFound/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/restaurants" element={<Restaurants />} />
      <Route
        path="/restaurants/:id"
        element={<RestaurantDetails />}
      />

      <Route path="/cart" element={<Cart />} />
      <Route path="/orders" element={<Orders />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;