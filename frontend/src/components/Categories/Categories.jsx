const categories = [
  {
    name: "Pizza",
    image: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png",
  },
  {
    name: "Burger",
    image: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
  },
  {
    name: "Biryani",
    image: "https://cdn-icons-png.flaticon.com/512/5787/5787016.png",
  },
  {
    name: "Chinese",
    image: "https://cdn-icons-png.flaticon.com/512/2718/2718224.png",
  },
  {
    name: "Desserts",
    image: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
  },
  {
    name: "Drinks",
    image: "https://cdn-icons-png.flaticon.com/512/2405/2405479.png",
  },
];

function Categories() {
  return (
    <section className="container py-5">
      <h2 className="text-center fw-bold mb-5">Browse Categories</h2>

      <div className="row">
        {categories.map((category, index) => (
          <div key={index} className="col-lg-2 col-md-4 col-6 mb-4">
            <div className="card border-0 shadow text-center p-3 h-100">
              <img
                src={category.image}
                alt={category.name}
                className="img-fluid mx-auto"
                style={{ width: 80 }}
              />

              <h5 className="mt-3">{category.name}</h5>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;