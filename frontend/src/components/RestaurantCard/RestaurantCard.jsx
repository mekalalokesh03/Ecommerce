import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow">

        <img
          src={restaurant.imageUrl}
          className="card-img-top"
          alt={restaurant.name}
          style={{ height: "220px", objectFit: "cover" }}
        />

        <div className="card-body">

          <h4>{restaurant.name}</h4>

          <p>
            <strong>Cuisine:</strong> {restaurant.cuisine}
          </p>

          <p>
            ⭐ {restaurant.rating}
          </p>

          <p>
            🚚 {restaurant.deliveryTime}
          </p>

          <Link
            to={`/restaurants/${restaurant.id}`}
            className="btn btn-danger w-100"
          >
            View Menu
          </Link>

        </div>

      </div>
    </div>
  );
}

export default RestaurantCard;