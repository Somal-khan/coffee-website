import { useState } from "react";
import "./App.css";

const MENU_ITEMS = [
  {
    id: 1,
    name: "Velvet Espresso",
    category: "Espresso",
    price: 3.5,
    description: "Rich double shot with notes of dark cocoa and toasted hazelnut.",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Oat Cortado",
    category: "Espresso",
    price: 4.5,
    description: "Equal parts bold espresso and silky steamed oat milk.",
  },
  {
    id: 3,
    name: "Caramel Sea Salt Latte",
    category: "Latte",
    price: 5.25,
    description: "House-made salted caramel swirled into double espresso and milk.",
    badge: "Popular",
  },
  {
    id: 4,
    name: "Honey Cinnamon Latte",
    category: "Latte",
    price: 5.0,
    description: "Wildflower honey, Ceylon cinnamon, and smooth micro-foam.",
  },
  {
    id: 5,
    name: "Kyoto Cold Brew",
    category: "Cold Brew",
    price: 4.75,
    description: "Slow-steeped for 18 hours for a smooth, low-acid finish.",
  },
  {
    id: 6,
    name: "Vanilla Bean Cold Foam Brew",
    category: "Cold Brew",
    price: 5.5,
    description: "Crisp cold brew topped with airy Madagascar vanilla sweet cream.",
  },
];

const CATEGORIES = ["All", "Espresso", "Latte", "Cold Brew"];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filteredItems =
    selectedCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const addToCart = (item) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.id === id ? { ...entry, qty: entry.qty + delta } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    setCart([]);
  };

  return (
    <div className="page">
      {/* Navbar */}
      <header className="navbar">
        <a href="#" className="logo">
          ☕ Hearth &amp; Roast
        </a>
        <nav className="nav-links">
          <a href="#menu">Menu</a>
          <a href="#about">Our Story</a>
          <a href="#visit">Visit</a>
        </nav>
        <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
          Order ({totalItems})
        </button>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">Small-Batch Specialty Coffee</span>
          <h1>Freshly roasted beans, poured with care every morning.</h1>
          <p>
            Ethically sourced single-origin coffees and signature house drinks
            crafted for slow mornings and focused afternoons.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="btn-primary">
              Explore Menu
            </a>
            <a href="#about" className="btn-secondary">
              How We Roast
            </a>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="section">
        <div className="section-header">
          <div>
            <span className="eyebrow">Daily Menu</span>
            <h2>Crafted to Order</h2>
          </div>
          <div className="filter-group">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`filter-btn ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="menu-card">
              <div className="card-top">
                <h3>{item.name}</h3>
                <span className="price">${item.price.toFixed(2)}</span>
              </div>
              {item.badge && <span className="badge">{item.badge}</span>}
              <p>{item.description}</p>
              <button className="add-btn" onClick={() => addToCart(item)}>
                + Add to Order
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="section about-section">
        <div className="about-box">
          <span className="eyebrow">Our Story</span>
          <h2>From High-Altitude Farms to Your Cup</h2>
          <p>
            We partner directly with family-owned growers and roast in small
            batches to highlight each harvest&apos;s natural sweetness, aroma, and
            clarity. Whether you take yours black or with house-made oat milk,
            every cup starts with intention.
          </p>
        </div>
      </section>

      {/* Visit / Footer */}
      <footer id="visit" className="footer">
        <div>
          <h3>Hearth &amp; Roast</h3>
          <p>214 Roastery Lane • Open Daily 7:00 AM – 7:00 PM</p>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Hearth &amp; Roast</p>
      </footer>

      {/* Order Drawer */}
      {isCartOpen && (
        <div className="drawer-backdrop" onClick={() => setIsCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3>Your Order</h3>
              <button
                className="close-btn"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close order drawer"
              >
                ✕
              </button>
            </div>

            {orderPlaced ? (
              <div className="order-confirmation">
                <h4>Order received! 🎉</h4>
                <p>Your drinks are being prepared and will be ready shortly.</p>
              </div>
            ) : cart.length === 0 ? (
              <p className="empty-cart">
                Your order is empty. Add a drink from the menu to get started.
              </p>
            ) : (
              <>
                <ul className="cart-list">
                  {cart.map((item) => (
                    <li key={item.id} className="cart-item">
                      <div>
                        <strong>{item.name}</strong>
                        <div className="muted">
                          ${(item.price * item.qty).toFixed(2)}
                        </div>
                      </div>
                      <div className="qty-controls">
                        <button onClick={() => updateQty(item.id, -1)}>
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)}>
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <form className="cart-footer" onSubmit={handleCheckout}>
                  <div className="subtotal-row">
                    <span>Subtotal</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                  </div>
                  <button type="submit" className="btn-primary full-width">
                    Place Pickup Order
                  </button>
                </form>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
