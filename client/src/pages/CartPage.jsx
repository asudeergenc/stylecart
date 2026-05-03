import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

function CartPage() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const subtotal = cartItems.reduce((total, item) => {
    return total + Number(item.price || 0) * Number(item.quantity || 1);
  }, 0);

  const shippingPrice = cartItems.length > 0 ? 4.99 : 0;
  const taxPrice = cartItems.length > 0 ? subtotal * 0.08 : 0;
  const finalTotal = subtotal + shippingPrice + taxPrice;

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <section className="section">
          <div className="section-header">
            <div>
              <h1 className="section-title">Shopping Cart</h1>
              <p className="section-subtitle">
                Review your selected items, update quantities, and continue to
                secure checkout.
              </p>
            </div>

            {cartItems.length > 0 && (
              <button className="secondary-btn" onClick={clearCart}>
                Clear Cart
              </button>
            )}
          </div>

          {cartItems.length === 0 ? (
            <div className="panel-card empty-state cart-empty-state">
              <div className="empty-icon">🛍️</div>

              <h2>Your cart is empty.</h2>

              <p>
                Looks like you have not added anything to your cart yet. Explore
                our collection and find your next favorite piece.
              </p>

              <Link to="/products" className="primary-btn">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <Link to={`/product-detail/${item.id}`}>
                      <img
                        src={item.image || "https://via.placeholder.com/400x500"}
                        alt={item.name}
                      />
                    </Link>

                    <div className="cart-item-info">
                      <span className="product-category-pill">
                        {item.category?.name || item.category || "Fashion"}
                      </span>

                      <Link to={`/product-detail/${item.id}`}>
                        <h3>{item.name}</h3>
                      </Link>

                      <p className="muted">
                        Unit Price: ${Number(item.price || 0).toFixed(2)}
                      </p>

                      <div className="cart-quantity-controls">
                        <button onClick={() => decreaseQuantity(item.id)}>
                          -
                        </button>

                        <strong>{item.quantity}</strong>

                        <button onClick={() => increaseQuantity(item.id)}>
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-side">
                      <strong className="cart-item-total">
                        ${Number((item.price || 0) * item.quantity).toFixed(2)}
                      </strong>

                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="cart-summary panel-card">
                <h2>Order Summary</h2>

                <div className="summary-line">
                  <span>Subtotal</span>
                  <strong>${subtotal.toFixed(2)}</strong>
                </div>

                <div className="summary-line">
                  <span>Shipping</span>
                  <strong>${shippingPrice.toFixed(2)}</strong>
                </div>

                <div className="summary-line">
                  <span>Estimated Tax</span>
                  <strong>${taxPrice.toFixed(2)}</strong>
                </div>

                <div className="summary-divider"></div>

                <div className="cart-total-row">
                  <span>Total</span>
                  <strong>${finalTotal.toFixed(2)}</strong>
                </div>

                <Link to="/checkout" className="primary-btn checkout-btn">
                  Proceed to Checkout
                </Link>

                <Link to="/products" className="secondary-link continue-link">
                  Continue Shopping
                </Link>
              </aside>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default CartPage;