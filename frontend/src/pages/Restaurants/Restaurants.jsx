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
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
    },
    {
      id: 5,
      name: "KFC",
      cuisine: "Chicken",
      rating: 4.3,
      deliveryTime: "22 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1562967916-eb82221dfb36?w=600",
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
    {
      id: 7,
      name: "Pizza Hut",
      cuisine: "Pizza",
      rating: 4.6,
      deliveryTime: "24 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    },
    {
      id: 8,
      name: "Bawarchi",
      cuisine: "Biryani",
      rating: 4.7,
      deliveryTime: "26 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    },
    {
      id: 9,
      name: "McDonald's",
      cuisine: "Burgers",
      rating: 4.5,
      deliveryTime: "19 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
    },
    {
      id: 10,
      name: "Barbeque Nation",
      cuisine: "Barbecue",
      rating: 4.8,
      deliveryTime: "35 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600",
    },
    {
      id: 11,
      name: "Taco Bell",
      cuisine: "Mexican",
      rating: 4.4,
      deliveryTime: "21 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600",
    },
    {
      id: 12,
      name: "Cafe Coffee Day",
      cuisine: "Cafe",
      rating: 4.3,
      deliveryTime: "15 mins",
      imageUrl:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
    },
  ];

  const filteredRestaurants = restaurants.filter(
    (restaurant) =>
      restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(search.toLowerCase())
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