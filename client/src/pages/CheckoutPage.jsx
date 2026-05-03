import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    phone: "",
    paymentMethod: "Credit Card",
  });

  const subtotal = cartItems.reduce((total, item) => {
    return total + Number(item.price || 0) * Number(item.quantity || 1);
  }, 0);

  const shippingPrice = cartItems.length > 0 ? 4.99 : 0;
  const taxPrice = cartItems.length > 0 ? subtotal * 0.08 : 0;
  const finalTotal = subtotal + shippingPrice + taxPrice;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty. Please add products before checkout.");
      navigate("/products");
      return;
    }

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.address ||
      !formData.city ||
      !formData.phone
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const savedUser = localStorage.getItem("stylecart-user");
      const storedUser = savedUser ? JSON.parse(savedUser) : null;

      if (!storedUser || !storedUser.id) {
        alert("Please login before placing an order.");
        navigate("/login");
        return;
      }

      const response = await axios.post("http://localhost:5000/api/orders", {
        userId: storedUser.id,
        customerName: formData.fullName,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        total: finalTotal,
        items: cartItems,
      });

      localStorage.setItem(
        "stylecart-last-order",
        response.data.order.orderNumber
      );

      clearCart();
      navigate("/order-success");
    } catch (error) {
      console.error("Order error:", error);
      alert("Something went wrong while placing your order.");
    }
  };

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <section className="section">
          <div className="section-header">
            <div>
              <h1 className="section-title">Checkout</h1>
              <p className="section-subtitle">
                Complete your shipping information and review your order before
                placing it.
              </p>
            </div>
          </div>

          {cartItems.length === 0 ? (
            <div className="panel-card empty-state cart-empty-state">
              <div className="empty-icon">🛒</div>

              <h2>Your cart is empty.</h2>

              <p>
                You need to add products to your cart before completing
                checkout.
              </p>

              <Link to="/products" className="primary-btn">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="checkout-layout">
              <form
                className="checkout-card panel-card"
                onSubmit={handlePlaceOrder}
              >
                <h2>Shipping Details</h2>

                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="+90 555 000 00 00"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Istanbul"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <textarea
                    name="address"
                    placeholder="Enter your delivery address"
                    rows="4"
                    value={formData.address}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="form-group">
                  <label>Payment Method</label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option>Credit Card</option>
                    <option>Debit Card</option>
                    <option>Cash on Delivery</option>
                  </select>
                </div>

                <button type="submit" className="primary-btn checkout-submit-btn">
                  Place Order
                </button>
              </form>

              <aside className="order-summary-card panel-card">
                <h2>Order Summary</h2>

                <div className="checkout-items">
                  {cartItems.map((item) => (
                    <div key={item.id} className="checkout-item">
                      <img
                        src={item.image || "https://via.placeholder.com/100x120"}
                        alt={item.name}
                      />

                      <div>
                        <h4>{item.name}</h4>
                        <p className="muted">
                          Qty: {item.quantity} × $
                          {Number(item.price || 0).toFixed(2)}
                        </p>
                      </div>

                      <strong>
                        $
                        {Number((item.price || 0) * item.quantity).toFixed(2)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="summary-divider"></div>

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
              </aside>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default CheckoutPage;