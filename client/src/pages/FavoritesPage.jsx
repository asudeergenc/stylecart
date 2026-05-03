import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useFavorites } from "../context/FavoritesContext";
import { useCart } from "../context/CartContext";

function FavoritesPage() {
  const { favorites, removeFromFavorites, clearFavorites } = useFavorites();
  const { addToCart } = useCart();

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <section className="section">
          <div className="section-header">
            <div>
              <h1 className="section-title">My Favorites</h1>
              <p className="section-subtitle">
                Your saved fashion pieces are here. Keep your favorite styles
                close and add them to your cart whenever you are ready.
              </p>
            </div>

            {favorites.length > 0 && (
              <button className="secondary-btn" onClick={clearFavorites}>
                Clear Favorites
              </button>
            )}
          </div>

          {favorites.length === 0 ? (
            <div className="panel-card empty-state">
              <h2>No favorite products yet.</h2>
              <p>
                Explore products and click the heart button to save your
                favorite items.
              </p>

              <Link to="/products" className="primary-btn">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="product-grid">
              {favorites.map((product) => (
                <div key={product.id} className="product-card">
                  <Link
                    to={`/product-detail/${product.id}`}
                    className="product-image-wrap"
                  >
                    <img
                      src={product.image || "https://via.placeholder.com/400x500"}
                      alt={product.name}
                      className="product-image"
                    />
                  </Link>

                  <div className="product-content">
                    <div className="product-meta">
                      <span className="product-category-pill">
                        {product.category?.name || product.category || "Fashion"}
                      </span>

                      <span className="product-price">
                        ${Number(product.price || 0).toFixed(2)}
                      </span>
                    </div>

                    <Link to={`/product-detail/${product.id}`}>
                      <h3>{product.name}</h3>
                    </Link>

                    <div className="favorite-actions">
                      <button
                        className="primary-btn"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>

                      <button
                        className="favorite-remove-btn"
                        onClick={() => removeFromFavorites(product.id)}
                      >
                        Remove
                      </button>
                    </div>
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

export default FavoritesPage;