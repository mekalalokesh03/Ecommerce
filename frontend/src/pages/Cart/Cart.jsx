import { Link } from "react-router-dom";

function Cart() {
  const cartItems = [
    {
      id: 1,
      name: "Chicken Biryani",
      price: 250,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=500",
    },
    {
      id: 2,
      name: "Butter Chicken",
      price: 280,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
    },
  ];

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container my-5">

      <h2 className="text-center mb-4">
        🛒 My Cart
      </h2>

      {cartItems.map((item) => (
        <div className="card mb-3 shadow" key={item.id}>

          <div className="row g-0">

            <div className="col-md-3">
              <img
                src={item.image}
                alt={item.name}
                className="img-fluid rounded-start"
                style={{
                  height: "180px",
                  width: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            <div className="col-md-9">

              <div className="card-body">

                <h4>{item.name}</h4>

                <h5 className="text-success">
                  ₹{item.price}
                </h5>

                <p>
                  Quantity : {item.quantity}
                </p>

                <button className="btn btn-danger">
                  Remove
                </button>

              </div>

            </div>

          </div>

        </div>
      ))}

      <div className="card shadow p-4">

        <h3>Total : ₹{total}</h3>

        <Link
          to="/orders"
          className="btn btn-success mt-3"
        >
          Proceed To Checkout
        </Link>

      </div>

    </div>
  );
}

export default Cart;