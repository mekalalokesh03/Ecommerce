import { useParams } from "react-router-dom";
import FoodCard from "../../components/FoodCard/FoodCard";

function RestaurantDetails() {
  const { id } = useParams();

  const restaurant = {
    id,
    name: "Paradise Biryani",
    cuisine: "Hyderabadi",
    rating: 4.8,
    deliveryTime: "25 mins",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
  };

  const menu = [
    {
      id: 1,
      name: "Chicken Biryani",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600",
    },
    {
      id: 2,
      name: "Mutton Biryani",
      price: 350,
      image:
        "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600",
    },
    {
      id: 3,
      name: "Chicken Fried Rice",
      price: 220,
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
    },
    {
      id: 4,
      name: "Butter Chicken",
      price: 280,
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    },
  ];

  return (
    <div className="container my-5">

      <div className="card shadow mb-5">

        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="card-img-top"
          style={{ height: "350px", objectFit: "cover" }}
        />

        <div className="card-body">

          <h2>{restaurant.name}</h2>

          <p>
            <strong>Cuisine:</strong> {restaurant.cuisine}
          </p>

          <p>⭐ {restaurant.rating}</p>

          <p>🚚 {restaurant.deliveryTime}</p>

        </div>

      </div>

      <h3 className="mb-4">Menu</h3>

      <div className="row">

        {menu.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
          />
        ))}

      </div>

    </div>
  );
}

export default RestaurantDetails;