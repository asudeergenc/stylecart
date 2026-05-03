import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AccountPage() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("stylecart-user");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    const parsedUser = JSON.parse(savedUser);
    setUser(parsedUser);

    const fetchOrders = async () => {
      try {
        setLoadingOrders(true);

        const response = await axios.get(
          `http://localhost:5000/api/orders/user/${parsedUser.id}`
        );

        setOrders(response.data);
      } catch (error) {
        console.error("Fetch orders error:", error);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("stylecart-user");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="page-shell">
        <Navbar />
        <div style={styles.container}>
          <p>Loading account...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <Navbar />

      <div style={styles.container}>
        <div style={styles.accountTopGrid}>
          <div style={styles.profileCard}>
            <div style={styles.avatar}>
              {(user.fullName || user.name || "U").charAt(0).toUpperCase()}
            </div>

            <div>
              <h1 style={styles.accountTitle}>My Account</h1>
              <p style={styles.subtitle}>
                Manage your StyleCart profile and review your shopping activity.
              </p>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoRow}>
                <span>Full Name</span>
                <strong>{user.fullName || user.name || "StyleCart User"}</strong>
              </div>

              <div style={styles.infoRow}>
                <span>Email</span>
                <strong>{user.email}</strong>
              </div>

              <div style={styles.infoRow}>
                <span>Account Type</span>
                <strong>Customer</strong>
              </div>

              <div style={styles.infoRow}>
                <span>Status</span>
                <strong style={{ color: "#16a34a" }}>Active</strong>
              </div>
            </div>

            <div style={styles.actionRow}>
              <Link to="/favorites" style={styles.primaryButton}>
                View Favorites
              </Link>

              <Link to="/cart" style={styles.secondaryButton}>
                View Cart
              </Link>

              <button onClick={handleLogout} style={styles.logoutButton}>
                Logout
              </button>
            </div>
          </div>

          <div style={styles.statsCard}>
            <span style={styles.statsLabel}>Total Orders</span>
            <strong style={styles.statsNumber}>{orders.length}</strong>
            <p style={styles.statsText}>Your completed StyleCart purchases.</p>
          </div>
        </div>

        <div style={styles.ordersCard}>
          <div style={styles.ordersHeader}>
            <div>
              <span style={styles.eyebrow}>Purchase History</span>
              <h2 style={styles.ordersTitle}>My Orders</h2>
              <p style={styles.subtitle}>
                Track your recent purchases, totals, and delivery information.
              </p>
            </div>

            <Link to="/products" style={styles.secondaryButton}>
              Continue Shopping
            </Link>
          </div>

          {loadingOrders ? (
            <p style={styles.subtitle}>Loading your orders...</p>
          ) : orders.length === 0 ? (
            <div style={styles.emptyBox}>
              <div style={styles.emptyIcon}>📦</div>
              <h3>No orders yet.</h3>
              <p>Your completed orders will appear here after checkout.</p>

              <Link to="/products" style={styles.primaryButton}>
                Start Shopping
              </Link>
            </div>
          ) : (
            <div style={styles.ordersList}>
              {orders.map((order) => (
                <div key={order.id} style={styles.orderItem}>
                  <div style={styles.orderTop}>
                    <div>
                      <div style={styles.orderNumberRow}>
                        <h3 style={styles.orderNumber}>{order.orderNumber}</h3>
                        <span style={styles.statusBadge}>Preparing</span>
                      </div>

                      <p style={styles.dateText}>
                        Ordered on{" "}
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>

                    <div style={styles.totalPill}>
                      ${Number(order.total).toFixed(2)}
                    </div>
                  </div>

                  <div style={styles.metaGrid}>
                    <div style={styles.metaBox}>
                      <span>Customer</span>
                      <strong>{order.customerName}</strong>
                    </div>

                    <div style={styles.metaBox}>
                      <span>City</span>
                      <strong>{order.city}</strong>
                    </div>

                    <div style={styles.metaBox}>
                      <span>Delivery Address</span>
                      <strong>{order.address}</strong>
                    </div>
                  </div>

                  <div style={styles.productsBox}>
                    {order.items.map((item) => (
                      <div key={item.id} style={styles.productRow}>
                        <div style={styles.productInfo}>
                          <span style={styles.productDot}></span>

                          <div>
                            <strong style={styles.productName}>{item.name}</strong>
                            <p style={styles.productDetail}>
                              Quantity: {item.quantity} · Unit Price: $
                              {Number(item.price || 0).toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <strong style={styles.productPrice}>
                          $
                          {Number(
                            Number(item.price || 0) *
                              Number(item.quantity || 1)
                          ).toFixed(2)}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1150px",
    margin: "0 auto",
    padding: "40px 24px",
  },

  accountTopGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 280px",
    gap: "24px",
    marginBottom: "28px",
  },

  profileCard: {
    background: "linear-gradient(135deg, #fff7fb 0%, #ffffff 55%, #fdf2f8 100%)",
    border: "1px solid rgba(236, 72, 153, 0.18)",
    borderRadius: "32px",
    padding: "30px",
    boxShadow: "0 24px 60px rgba(236, 72, 153, 0.12)",
  },

  avatar: {
    width: "78px",
    height: "78px",
    borderRadius: "26px",
    background: "linear-gradient(135deg, #ec4899, #f97316)",
    color: "white",
    fontSize: "34px",
    fontWeight: "900",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "18px",
    boxShadow: "0 18px 35px rgba(236, 72, 153, 0.35)",
  },

  accountTitle: {
    margin: "0 0 8px",
    fontSize: "34px",
    color: "#111827",
  },

  subtitle: {
    margin: "0",
    color: "#6b7280",
    fontSize: "15px",
    lineHeight: "1.6",
  },

  infoBox: {
    marginTop: "24px",
    display: "grid",
    gap: "12px",
  },

  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    padding: "14px 16px",
    borderRadius: "18px",
    background: "rgba(255, 255, 255, 0.85)",
    border: "1px solid rgba(236, 72, 153, 0.1)",
    color: "#374151",
  },

  actionRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "24px",
  },

  primaryButton: {
    textDecoration: "none",
    border: "none",
    borderRadius: "999px",
    padding: "13px 22px",
    background: "linear-gradient(135deg, #ec4899, #f97316)",
    color: "white",
    fontWeight: "800",
    cursor: "pointer",
    display: "inline-block",
  },

  secondaryButton: {
    textDecoration: "none",
    borderRadius: "999px",
    padding: "12px 22px",
    background: "white",
    color: "#111827",
    fontWeight: "800",
    border: "1px solid #e5e7eb",
    cursor: "pointer",
    display: "inline-block",
  },

  logoutButton: {
    border: "none",
    borderRadius: "999px",
    padding: "13px 22px",
    background: "#111827",
    color: "white",
    fontWeight: "800",
    cursor: "pointer",
  },

  statsCard: {
    borderRadius: "32px",
    padding: "30px",
    background: "linear-gradient(135deg, #ec4899, #fb7185, #f97316)",
    color: "white",
    boxShadow: "0 24px 60px rgba(236, 72, 153, 0.26)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },

  statsLabel: {
    fontSize: "13px",
    fontWeight: "900",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.82)",
  },

  statsNumber: {
    fontSize: "56px",
    lineHeight: "1",
    margin: "14px 0",
  },

  statsText: {
    margin: "0",
    color: "rgba(255,255,255,0.88)",
    lineHeight: "1.5",
  },

  ordersCard: {
    borderRadius: "34px",
    padding: "34px",
    background:
      "radial-gradient(circle at top right, rgba(236,72,153,0.16), transparent 34%), linear-gradient(135deg, #ffffff, #fff7fb)",
    border: "1px solid rgba(236,72,153,0.16)",
    boxShadow: "0 28px 70px rgba(15, 23, 42, 0.1)",
  },

  ordersHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "20px",
    marginBottom: "28px",
  },

  eyebrow: {
    display: "inline-block",
    padding: "7px 13px",
    borderRadius: "999px",
    background: "#fce7f3",
    color: "#db2777",
    fontSize: "12px",
    fontWeight: "900",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    marginBottom: "10px",
  },

  ordersTitle: {
    margin: "0 0 8px",
    fontSize: "34px",
    color: "#111827",
  },

  emptyBox: {
    textAlign: "center",
    padding: "48px 24px",
    borderRadius: "28px",
    background: "white",
    border: "1px dashed rgba(236,72,153,0.35)",
  },

  emptyIcon: {
    fontSize: "42px",
    marginBottom: "12px",
  },

  ordersList: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },

  orderItem: {
    padding: "24px",
    borderRadius: "30px",
    background: "white",
    border: "1px solid rgba(236,72,153,0.14)",
    boxShadow: "0 20px 50px rgba(236,72,153,0.1)",
  },

  orderTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "18px",
    paddingBottom: "18px",
    marginBottom: "18px",
    borderBottom: "1px solid rgba(236,72,153,0.12)",
  },

  orderNumberRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },

  orderNumber: {
    margin: "0",
    fontSize: "21px",
    color: "#111827",
  },

  statusBadge: {
    padding: "7px 14px",
    borderRadius: "999px",
    background: "#fef3c7",
    color: "#92400e",
    fontSize: "12px",
    fontWeight: "900",
  },

  dateText: {
    margin: "8px 0 0",
    color: "#6b7280",
    fontSize: "14px",
  },

  totalPill: {
    background: "#111827",
    color: "white",
    padding: "12px 18px",
    borderRadius: "999px",
    fontWeight: "900",
    whiteSpace: "nowrap",
  },

  metaGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "14px",
    marginBottom: "20px",
  },

  metaBox: {
    background: "#fff7fb",
    border: "1px solid rgba(236,72,153,0.13)",
    borderRadius: "20px",
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  productsBox: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  productRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    padding: "15px 16px",
    borderRadius: "18px",
    background: "linear-gradient(135deg, #fff7fb, #ffffff)",
    border: "1px solid rgba(236,72,153,0.12)",
  },

  productInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  productDot: {
    width: "12px",
    height: "12px",
    minWidth: "12px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #ec4899, #f97316)",
    boxShadow: "0 0 0 6px rgba(236,72,153,0.1)",
  },

  productName: {
    color: "#111827",
    fontSize: "15px",
  },

  productDetail: {
    margin: "4px 0 0",
    color: "#6b7280",
    fontSize: "13px",
  },

  productPrice: {
    color: "#db2777",
    fontSize: "15px",
    fontWeight: "900",
    whiteSpace: "nowrap",
  },
};

export default AccountPage;