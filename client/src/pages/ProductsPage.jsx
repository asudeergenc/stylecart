import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category?.name === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = ["All", "T-Shirts", "Trousers", "Jackets", "Shoes"];

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <section className="section">
          <div className="section-header">
            <div>
              <h1 className="section-title" style={{ fontSize: "2rem" }}>All Products</h1>
              <p className="section-subtitle">
                Browse the collection and discover refined essentials for every style.
              </p>
            </div>
          </div>

          <div className="panel-card" style={{ padding: "24px", marginBottom: "24px" }}>
            <div className="toolbar">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>

              <div className="filter-row">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {!loading && (
              <p className="muted" style={{ margin: 0 }}>
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>

          {loading ? (
            <p className="muted">Loading products...</p>
          ) : filteredProducts.length === 0 ? (
            <div className="panel-card empty-state">
              No products matched your search or selected category.
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image-area">
  <Link
    to={`/product-detail/${product.id}`}
    className="product-image-wrap"
  >
    <img
      src={product.image || "https://via.placeholder.com/400x500"}
      alt={product.name || "Product"}
      className="product-image"
    />
  </Link>

  <button
    className={`favorite-btn ${isFavorite(product.id) ? "active" : ""}`}
    onClick={() => toggleFavorite(product)}
  >
    ♥
  </button>
</div>

                  <div className="product-content">
                    <div className="product-meta">
                      <span className="product-category-pill">
                        {product.category?.name || "Fashion"}
                      </span>
                      <span className="product-price">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    <Link to={`/product-detail/${product.id}`}>
                      <h3>{product.name}</h3>
                    </Link>

                    <button
                      onClick={() => addToCart(product)}
                      className="primary-btn"
                      style={{ width: "100%", marginTop: "10px" }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default ProductsPage;
