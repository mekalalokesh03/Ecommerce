import { useState } from "react";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";

function Restaurants() {

  const [search, setSearch] = useState("");

  const restaurants = [
    {
      id: 1,
      name: "Paradise Biryani",
      cuisine: "Hyderabadi",
      rating: 4.8,
      deliveryTime: "25 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=600",
    },
    {
      id: 2,
      name: "Domino's Pizza",
      cuisine: "Pizza",
      rating: 4.5,
      deliveryTime: "30 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    },
    {
      id: 3,
      name: "Burger King",
      cuisine: "Fast Food",
      rating: 4.4,
      deliveryTime: "20 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    },
    {
      id: 4,
      name: "Mehfil",
      cuisine: "Biryani",
      rating: 4.7,
      deliveryTime: "28 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1604908554007-7d0d1a5d3c3d?w=600",
    },
    {
      id: 5,
      name: "KFC",
      cuisine: "Chicken",
      rating: 4.3,
      deliveryTime: "22 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600",
    },
    {
      id: 6,
      name: "Subway",
      cuisine: "Healthy",
      rating: 4.2,
      deliveryTime: "18 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
    },
  ];

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container my-5">

      <h2 className="text-center mb-4 fw-bold">
        🍽 Restaurants Near You
      </h2>

      <div className="row justify-content-center mb-4">

        <div className="col-md-6">

          <input
            type="text"
            className="form-control"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      <div className="row">

        {filteredRestaurants.length > 0 ? (
          filteredRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
            />
          ))
        ) : (
          <div className="text-center">
            <h5>No restaurants found.</h5>
          </div>
        )}

      </div>

    </div>
  );
}

export default Restaurants;