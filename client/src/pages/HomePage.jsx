import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function HomePage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main className="home-page">
        <section className="home-hero">
          <div className="home-hero-content">
            <span className="hero-label">New Season Collection</span>

            <h1>
              Elevate your style with modern fashion essentials.
            </h1>

            <p>
              Discover curated clothing pieces, premium looks, smooth shopping,
              wishlist features, secure checkout, and a smart shopping assistant
              built for a real e-commerce experience.
            </p>

            <div className="hero-actions">
              <Link to="/products" className="primary-btn">
                Shop Now
              </Link>

              <Link to="/register" className="secondary-btn">
                Create Account
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <strong>50+</strong>
                <span>Fashion Items</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Shopping Assistant</span>
              </div>

              <div>
                <strong>Fast</strong>
                <span>Checkout Flow</span>
              </div>
            </div>
          </div>

          <div className="home-hero-visual">
            <div className="hero-image-card">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
                alt="Fashion shopping"
              />

              <div className="floating-tag top-tag">
                Premium Drop
              </div>

              <div className="floating-tag bottom-tag">
                Limited Picks
              </div>
            </div>
          </div>
        </section>

        <section className="home-feature-section">
          <div className="home-feature-card">
            <span>Wishlist</span>
            <h3>Save your favorite products</h3>
            <p>
              Users can add products to favorites and revisit their saved items
              anytime.
            </p>
          </div>

          <div className="home-feature-card">
            <span>Cart</span>
            <h3>Manage shopping cart easily</h3>
            <p>
              Quantity controls, remove actions, subtotal, shipping, tax, and
              total calculation are included.
            </p>
          </div>

          <div className="home-feature-card">
            <span>Assistant</span>
            <h3>Get guided while shopping</h3>
            <p>
              StyleCart Assistant helps users navigate to products, cart,
              checkout, and support pages.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;