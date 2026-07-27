import RestaurantCard from "../RestaurantCard/RestaurantCard";

const restaurants = [
  {
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  },
  {
    name: "Biryani House",
    cuisine: "Hyderabadi",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=600",
  },
  {
    name: "Burger Hub",
    cuisine: "Fast Food",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
];

function FeaturedRestaurants() {
  return (
    <section className="container py-5">

      <h2 className="fw-bold text-center mb-5">
        Featured Restaurants
      </h2>

      <div className="row">
        {restaurants.map((restaurant, index) => (
          <RestaurantCard
            key={index}
            restaurant={restaurant}
          />
        ))}
      </div>

    </section>
  );
}

export default FeaturedRestaurants;