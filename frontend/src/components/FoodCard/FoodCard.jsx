import { useCart } from "../../context/CartContext";

function FoodCard({ food }) {

  const { addToCart } = useCart();

  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 shadow">

        <img
          src={food.image}
          alt={food.name}
          className="card-img-top"
          style={{ height: "200px", objectFit: "cover" }}
        />

        <div className="card-body">

          <h5>{food.name}</h5>

          <h6 className="text-success">₹{food.price}</h6>

          <button
            className="btn btn-danger w-100"
            onClick={() => addToCart(food)}
          >
            Add To Cart
          </button>

        </div>

      </div>
    </div>
  );
}

export default FoodCard; 