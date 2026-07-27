function Orders() {

  const orders = [

    {
      id: 101,
      restaurant: "Paradise Biryani",
      total: 780,
      status: "Delivered",
      date: "27 July 2026",
    },

    {
      id: 102,
      restaurant: "Domino's Pizza",
      total: 560,
      status: "Preparing",
      date: "28 July 2026",
    },

  ];

  return (

    <div className="container my-5">

      <h2 className="text-center mb-4">
        📦 My Orders
      </h2>

      {orders.map((order) => (

        <div
          className="card shadow mb-4"
          key={order.id}
        >

          <div className="card-body">

            <h4>{order.restaurant}</h4>

            <p>

              <strong>Order ID :</strong> #{order.id}

            </p>

            <p>

              <strong>Date :</strong> {order.date}

            </p>

            <p>

              <strong>Total :</strong> ₹{order.total}

            </p>

            <h5>

              Status :
              <span className="badge bg-success ms-2">
                {order.status}
              </span>

            </h5>

          </div>

        </div>

      ))}

    </div>

  );

}

export default Orders;