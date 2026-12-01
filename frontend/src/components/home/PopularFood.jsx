
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";

function PopularFood() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState({});
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Pizza", "Burger", "Chicken", "Vegetarian", "Dessert"];

  // Fetch food from API
  useEffect(() => {
    fetch("https://dummyjson.com/recipes?limit=8")
      .then((res) => res.json())
      .then((data) => setProducts(data.recipes))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  // Filter products
  const filteredProducts = products.filter((food) => {
    const text = (food.name + " " + food.tags.join(" ")).toLowerCase();
    return category === "All" || text.includes(category.toLowerCase());
  });

  // Favorite
  const toggleFavorite = (id) => {
    setFavorites(
      favorites.includes(id)
        ? favorites.filter((item) => item !== id)
        : [...favorites, id]
    );
  };

  // Cart
  const addToCart = (id) => {
    setCart({ ...cart, [id]: (cart[id] || 0) + 1 });
  };

  const removeFromCart = (id) => {
    const updated = { ...cart };

    if (updated[id] > 1) updated[id]--;
    else delete updated[id];

    setCart(updated);
  };

  return (
    <section className="py-5 bg-white">
      <div className="container">

        <h2 className="text-center fw-bold mb-4" style={{ fontSize: "36px" }}>
          Popular Near You
        </h2>

        <div className="mx-auto mb-4" style={{
          width: "70px",
          height: "4px",
          background: "#ffc107",
          borderRadius: "5px"
        }} />

        {/* Categories */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
          {categories.map((item) => (
            <button
              key={item}
              className="btn btn-sm rounded-pill"
              onClick={() => setCategory(item)}
              style={{
                background: category === item ? "#fc8019" : "#fff",
                color: category === item ? "#fff" : "#555",
                border: "1px solid #eee"
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Food Cards */}
        {loading ? (
          <p className="text-center">Loading food...</p>
        ) : (
          <div className="row g-4">
            {filteredProducts.map((food) => {
              const quantity = cart[food.id] || 0;
              const favorite = favorites.includes(food.id);
              const price = 99 + (food.id % 10) * 20;

              return (
                <div className="col-6 col-md-4 col-lg-3" key={food.id}>
                  <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                    <div className="position-relative p-2">
                      <img
                        src={food.image}
                        alt={food.name}
                        className="w-100 rounded-3"
                        style={{ height: "160px", objectFit: "cover" }}
                      />

                      <button
                        className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3"
                        onClick={() => toggleFavorite(food.id)}
                      >
                        {favorite ? "♥" : "♡"}
                      </button>
                    </div>

                    <div className="card-body pt-1">
                      <h6 className="fw-bold">{food.name}</h6>

                      <div className="d-flex gap-2 mb-2">
                        <span className="badge bg-success">
                          ★ {food.rating}
                        </span>
                        <small className="text-secondary">
                          {food.prepTimeMinutes} min
                        </small>
                      </div>

                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <strong className="fs-5">₹{price}</strong>

                        {quantity === 0 ? (
                          <button
                            className="btn btn-sm px-3 fw-bold"
                            onClick={() => addToCart(food.id)}
                            style={{ color: "#fc8019", border: "1px solid #fc8019" }}
                          >
                            ADD
                          </button>
                        ) : (
                          <div className="d-flex align-items-center rounded-2"
                            style={{ border: "1px solid #fc8019", color: "#fc8019" }}>
                            <button className="btn btn-sm fw-bold"
                              onClick={() => removeFromCart(food.id)}
                              style={{ color: "#fc8019" }}>
                              −
                            </button>

                            <span className="fw-bold">{quantity}</span>

                            <button className="btn btn-sm fw-bold"
                              onClick={() => addToCart(food.id)}
                              style={{ color: "#fc8019" }}>
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <p className="text-center py-4">No food found.</p>
        )}

      </div>
    </section>
  );
}

export default PopularFood;
