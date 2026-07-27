import { useParams } from "react-router-dom";
import FoodCard from "../../components/FoodCard/FoodCard";

function RestaurantDetails() {
  const { id } = useParams();

  const restaurants = {
    1: {
      name: "Paradise Biryani",
      cuisine: "Hyderabadi",
      rating: 4.8,
      deliveryTime: "25 mins",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
      menu: [
        { id: 101, name: "Chicken Dum Biryani", price: 250, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600" },
        { id: 102, name: "Mutton Biryani", price: 350, image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600" },
        { id: 103, name: "Chicken 65", price: 220, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600" },
        { id: 104, name: "Veg Biryani", price: 180, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600" },
      ],
    },

    2: {
      name: "Domino's Pizza",
      cuisine: "Pizza",
      rating: 4.5,
      deliveryTime: "30 mins",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200",
      menu: [
        { id: 201, name: "Margherita Pizza", price: 199, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" },
        { id: 202, name: "Farmhouse Pizza", price: 299, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" },
        { id: 203, name: "Garlic Bread", price: 149, image: "https://images.unsplash.com/photo-1548365328-9f547fb0953b?w=600" },
        { id: 204, name: "Choco Lava Cake", price: 109, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600" },
      ],
    },

    3: {
      name: "Burger King",
      cuisine: "Fast Food",
      rating: 4.4,
      deliveryTime: "20 mins",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200",
      menu: [
        { id: 301, name: "Whopper", price: 229, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" },
        { id: 302, name: "Chicken Burger", price: 189, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600" },
        { id: 303, name: "French Fries", price: 99, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600" },
        { id: 304, name: "Coke", price: 60, image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=600" },
      ],
    },

    4: {
      name: "Mehfil",
      cuisine: "Biryani",
      rating: 4.7,
      deliveryTime: "28 mins",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200",
      menu: [
        { id: 401, name: "Special Chicken Biryani", price: 270, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600" },
        { id: 402, name: "Mutton Biryani", price: 370, image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600" },
        { id: 403, name: "Apollo Fish", price: 240, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600" },
        { id: 404, name: "Double Ka Meetha", price: 120, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600" },
      ],
    },

    5: {
      name: "KFC",
      cuisine: "Chicken",
      rating: 4.3,
      deliveryTime: "22 mins",
      image: "https://images.unsplash.com/photo-1562967916-eb82221dfb36?w=1200",
      menu: [
        { id: 501, name: "Hot & Crispy Chicken", price: 249, image: "https://images.unsplash.com/photo-1562967916-eb82221dfb36?w=600" },
        { id: 502, name: "Chicken Bucket", price: 599, image: "https://images.unsplash.com/photo-1562967916-eb82221dfb36?w=600" },
        { id: 503, name: "Chicken Popcorn", price: 199, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600" },
        { id: 504, name: "Zinger Burger", price: 229, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600" },
      ],
    },

    6: {
      name: "Subway",
      cuisine: "Healthy",
      rating: 4.2,
      deliveryTime: "18 mins",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200",
      menu: [
        { id: 601, name: "Veg Sub", price: 199, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600" },
        { id: 602, name: "Chicken Sub", price: 249, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600" },
        { id: 603, name: "Paneer Sub", price: 219, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600" },
        { id: 604, name: "Cold Coffee", price: 99, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600" },
      ],
    },
  };

  const restaurant = restaurants[id];

  if (!restaurant) {
    return (
      <div className="container mt-5 text-center">
        <h2>Restaurant Not Found</h2>
      </div>
    );
  }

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
        {restaurant.menu.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
}

export default RestaurantDetails;