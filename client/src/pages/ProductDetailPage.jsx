import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";

function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products/${id}`)
      .then((response) => {
        setProduct(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Product detail error:", error);
        setLoading(false);
      });
  }, [id]);

  const getCategoryName = () => {
    if (!product?.category) {
      return "Fashion";
    }

    if (typeof product.category === "string") {
      return product.category;
    }

    if (typeof product.category === "object" && product.category.name) {
      return product.category.name;
    }

    return "Fashion";
  };

  const handleAddToCart = () => {
  if (!product) return;

  addToCart(product, quantity);
};

  if (loading) {
    return (
      <div className="page-shell">
        <Navbar />

        <div className="page-container">
          <p className="muted">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page-shell">
        <Navbar />

        <div className="page-container">
          <div className="panel-card empty-state">
            Product not found.
            <br />

            <Link
              to="/products"
              className="primary-btn"
              style={{ marginTop: "16px" }}
            >
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <section className="product-detail-layout">
          <div className="product-detail-image-card">
            <img
              src={product.image || "https://via.placeholder.com/600x700"}
              alt={product.name}
              className="product-detail-image"
            />
          </div>

          <div className="product-detail-info panel-card">
            <div className="product-detail-top">
              <span className="product-category-pill">{getCategoryName()}</span>

              <button
                className={`detail-favorite-btn ${
                  isFavorite(product.id) ? "active" : ""
                }`}
                onClick={() => toggleFavorite(product)}
              >
                ♥
              </button>
            </div>

            <h1 className="product-detail-title">{product.name}</h1>

            <p className="product-detail-description">
              {product.description ||
                "A stylish and carefully selected fashion item designed to complete your everyday look with comfort and elegance."}
            </p>

            <div className="product-detail-price">
              ${Number(product.price || 0).toFixed(2)}
            </div>

            <div className="product-detail-extra">
              <div>
                <strong>Availability:</strong>
                <span> In Stock</span>
              </div>

              <div>
                <strong>Delivery:</strong>
                <span> 2–5 business days</span>
              </div>

              <div>
                <strong>Return:</strong>
                <span> 14-day return policy</span>
              </div>
            </div>

            <div className="quantity-box">
              <span>Quantity</span>

              <div className="quantity-controls">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  -
                </button>

                <strong>{quantity}</strong>

                <button onClick={() => setQuantity((prev) => prev + 1)}>
                  +
                </button>
              </div>
            </div>

            <button
              className="primary-btn detail-add-btn"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <Link to="/products" className="secondary-link">
              ← Back to Products
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProductDetailPage;