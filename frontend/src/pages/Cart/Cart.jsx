import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h2>Your Cart is Empty</h2>
      </div>
    );
  }

  return (
    <div className="container my-5">

      <h2 className="mb-4">
        🛒 My Cart
      </h2>

      {cartItems.map((item) => (

        <div className="card mb-3 shadow" key={item.id}>

          <div className="card-body">

            <div className="row align-items-center">

              <div className="col-md-2">

                <img
                  src={item.image}
                  alt={item.name}
                  className="img-fluid rounded"
                />

              </div>

              <div className="col-md-4">

                <h4>{item.name}</h4>

                <h5 className="text-success">
                  ₹{item.price}
                </h5>

              </div>

              <div className="col-md-3">

                <button
                  className="btn btn-secondary me-2"
                  onClick={() => decreaseQuantity(item.id)}
                >
                  -
                </button>

                {item.quantity}

                <button
                  className="btn btn-secondary ms-2"
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>

              </div>

              <div className="col-md-3">

                <button
                  className="btn btn-danger"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>

              </div>

            </div>

          </div>

        </div>

      ))}

      <div className="card p-4">

        <h3>Total : ₹{total}</h3>

        <Link
          to="/orders"
          className="btn btn-success mt-3"
        >
          Checkout
        </Link>

      </div>

    </div>
  );
}

export default Cart;