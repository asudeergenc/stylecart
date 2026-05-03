import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ChatBot() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 👋 I’m StyleCart Assistant. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");

  const getBotReply = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (message.includes("shipping") || message.includes("delivery")) {
      return {
        text: "Our standard delivery usually takes 2–5 business days.",
      };
    }

    if (message.includes("return") || message.includes("refund")) {
      return {
        text: "You can return your items within 14 days if they are unused and in original condition.",
      };
    }

    if (message.includes("size")) {
      return {
        text: "You can check the size guide on each product page. If you are between sizes, we recommend choosing the larger one.",
      };
    }

    if (message.includes("payment")) {
      return {
        text: "We accept credit cards, debit cards, and secure online payment methods.",
      };
    }

    if (message.includes("discount") || message.includes("coupon")) {
      return {
        text: "You can follow our campaigns on the homepage. Discount codes can be applied during checkout.",
      };
    }

    if (
      message.includes("dress") ||
      message.includes("clothes") ||
      message.includes("product") ||
      message.includes("products") ||
      message.includes("shoes") ||
      message.includes("sneakers") ||
      message.includes("jacket") ||
      message.includes("coat")
    ) {
      return {
        text: "You can explore our latest fashion products on the Products page.",
        path: "/products",
        buttonText: "View Products",
      };
    }

    if (message.includes("cart") || message.includes("basket")) {
      return {
        text: "You can view your selected items in the Cart page and update quantities before checkout.",
        path: "/cart",
        buttonText: "Go to Cart",
      };
    }

    if (message.includes("checkout")) {
      return {
        text: "You can complete your order securely on the Checkout page.",
        path: "/checkout",
        buttonText: "Go to Checkout",
      };
    }

    if (message.includes("order")) {
      return {
        text: "After checkout, your order will be confirmed and you will see an order success page.",
        path: "/order-success",
        buttonText: "View Order Success",
      };
    }

    if (message.includes("contact") || message.includes("support")) {
      return {
        text: "You can contact StyleCart support at support@stylecart.com for further help.",
      };
    }

    if (message.includes("hello") || message.includes("hi")) {
      return {
        text: "Hello! 😊 I can help you with products, shipping, returns, sizes, payment, cart, and checkout.",
      };
    }

    return {
      text: "I’m here to help with StyleCart questions like products, shipping, returns, sizing, payment, cart, and checkout.",
      path: "/products",
      buttonText: "Start Shopping",
    };
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    const reply = getBotReply(input);

    const botMessage = {
      sender: "bot",
      text: reply.text,
      path: reply.path,
      buttonText: reply.buttonText,
    };

    setMessages((prevMessages) => [...prevMessages, userMessage, botMessage]);
    setInput("");
  };

  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div style={styles.wrapper}>
      {isOpen && (
        <div style={styles.chatBox}>
          <div style={styles.header}>
            <div>
              <h3 style={styles.title}>StyleCart Assistant</h3>
              <p style={styles.status}>Online now</p>
            </div>

            <button style={styles.closeButton} onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <div style={styles.messages}>
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  ...styles.message,
                  ...(msg.sender === "user"
                    ? styles.userMessage
                    : styles.botMessage),
                }}
              >
                <div>{msg.text}</div>

                {msg.path && (
                  <button
                    style={styles.messageButton}
                    onClick={() => handleNavigate(msg.path)}
                  >
                    {msg.buttonText}
                  </button>
                )}
              </div>
            ))}
          </div>

          <div style={styles.inputArea}>
            <input
              style={styles.input}
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button style={styles.sendButton} onClick={handleSend}>
              Send
            </button>
          </div>
        </div>
      )}

      <button style={styles.floatingButton} onClick={() => setIsOpen(!isOpen)}>
        💬
      </button>
    </div>
  );
}

const styles = {
  wrapper: {
    position: "fixed",
    right: "24px",
    bottom: "24px",
    zIndex: 999,
    fontFamily: "Arial, sans-serif",
  },

  floatingButton: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    border: "none",
    background: "linear-gradient(135deg, #111827, #ec4899)",
    color: "white",
    fontSize: "28px",
    cursor: "pointer",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  },

  chatBox: {
    width: "340px",
    height: "460px",
    backgroundColor: "white",
    borderRadius: "22px",
    boxShadow: "0 18px 45px rgba(0,0,0,0.25)",
    overflow: "hidden",
    marginBottom: "16px",
    display: "flex",
    flexDirection: "column",
  },

  header: {
    background: "linear-gradient(135deg, #111827, #ec4899)",
    color: "white",
    padding: "18px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    margin: 0,
    fontSize: "18px",
  },

  status: {
    margin: "4px 0 0",
    fontSize: "13px",
    opacity: 0.85,
  },

  closeButton: {
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: "28px",
    cursor: "pointer",
  },

  messages: {
    flex: 1,
    padding: "16px",
    overflowY: "auto",
    backgroundColor: "#f9fafb",
  },

  message: {
    padding: "10px 13px",
    borderRadius: "16px",
    marginBottom: "10px",
    maxWidth: "80%",
    fontSize: "14px",
    lineHeight: "1.4",
  },

  botMessage: {
    backgroundColor: "#e5e7eb",
    color: "#111827",
    alignSelf: "flex-start",
  },

  userMessage: {
    backgroundColor: "#ec4899",
    color: "white",
    marginLeft: "auto",
  },

  messageButton: {
    display: "inline-block",
    marginTop: "8px",
    padding: "7px 12px",
    border: "none",
    borderRadius: "999px",
    backgroundColor: "#111827",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "13px",
  },

  inputArea: {
    display: "flex",
    gap: "8px",
    padding: "12px",
    borderTop: "1px solid #e5e7eb",
    backgroundColor: "white",
  },

  input: {
    flex: 1,
    border: "1px solid #d1d5db",
    borderRadius: "12px",
    padding: "10px",
    outline: "none",
  },

  sendButton: {
    border: "none",
    backgroundColor: "#111827",
    color: "white",
    padding: "10px 14px",
    borderRadius: "12px",
    cursor: "pointer",
  },
};

export default ChatBot;