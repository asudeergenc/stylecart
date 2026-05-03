import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function OrderSuccessPage() {
  const orderNumber =
  localStorage.getItem("stylecart-last-order") || "SC-000000";

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <section className="section">
          <div className="success-card panel-card">
            <div className="success-icon">✓</div>

            <h1>Order Placed Successfully!</h1>

            <p>
              Thank you for shopping with StyleCart. Your order has been
              received and is now being prepared.
            </p>

            <div className="order-info-box">
              <div className="order-info-row">
                <span>Order Number</span>
                <strong>{orderNumber}</strong>
              </div>

              <div className="order-info-row">
                <span>Estimated Delivery</span>
                <strong>2–5 business days</strong>
              </div>

              <div className="order-info-row">
                <span>Payment Status</span>
                <strong>Confirmed</strong>
              </div>
            </div>

            <div className="success-actions">
              <Link to="/products" className="primary-btn">
                Continue Shopping
              </Link>

              <Link to="/favorites" className="secondary-btn">
                View Favorites
              </Link>
            </div>

            <p className="success-note">
              A confirmation email will be sent to your registered email address.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default OrderSuccessPage;