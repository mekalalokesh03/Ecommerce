function Hero() {
  return (
    <div className="bg-light py-5">

      <div className="container">

        <div className="row align-items-center">

          <div className="col-md-6">

            <h1 className="display-3 fw-bold">
              Delicious Food
              <br />
              Delivered Fast
            </h1>

            <p className="lead mt-3">
              Order your favorite meals from the best restaurants near you.
            </p>

            <button className="btn btn-danger btn-lg mt-3">
              Order Now
            </button>

          </div>

          <div className="col-md-6 text-center">

            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700"
              className="img-fluid rounded shadow"
              alt="Pizza"
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Hero;