import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Boss Beef",
    price: 25000,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    description:
      "Beef patty juicy, fresh lettuce, tomato, dan saus spesial BUNBOSS.",
    badge: "BEST SELLER",
  },
  {
    id: 2,
    name: "Cheese Boss",
    price: 28000,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85",
    description:
      "Burger beef dengan melted cheese yang creamy dan gurih.",
  },
  {
    id: 3,
    name: "Double Boss",
    price: 35000,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=900&q=85",
    description:
      "Dua beef patty juicy untuk kamu yang ingin rasa lebih mantap.",
  },
  {
    id: 4,
    name: "Chicken Crunch",
    price: 23000,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85",
    description:
      "Crispy chicken renyah dengan saus spesial BUNBOSS.",
  },
  {
    id: 5,
    name: "French Fries",
    price: 12000,
    category: "Snack",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
    description:
      "Kentang goreng renyah dengan bumbu gurih.",
  },
  {
    id: 6,
    name: "Boss Cola",
    price: 8000,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1629203849820-fdd70d49c38e?auto=format&fit=crop&w=900&q=85",
    description:
      "Cola dingin yang menyegarkan dan cocok menemani burger.",
  },
];

const formatPrice = (price) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
};

function App() {
  const [category, setCategory] = useState("Semua");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const categories = ["Semua", "Burger", "Snack", "Drink"];

  const filteredProducts =
    category === "Semua"
      ? products
      : products.filter((item) => item.category === category);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...current,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  const increaseQuantity = (id) => {
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const orderWhatsApp = () => {
    if (cart.length === 0) return;

    const orderList = cart
      .map(
        (item) =>
          `${item.name} x${item.quantity} - ${formatPrice(
            item.price * item.quantity
          )}`
      )
      .join("\n");

    const message = `Halo BUNBOSS! 🍔

Saya ingin memesan:

${orderList}

Total: ${formatPrice(totalPrice)}

Terima kasih!`;

    const phoneNumber = "6281234567890";

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <div className="container nav-inner">

          <a href="#home" className="logo">
            BUN<span>BOSS</span>
          </a>

          <nav>
            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#about">Tentang</a>
            <a href="#contact">Kontak</a>
          </nav>

          <button
            className="cart-btn"
            onClick={() => setCartOpen(true)}
          >
            <span className="cart-icon">🛒</span>
            <span className="cart-text">Keranjang</span>

            {totalItems > 0 && (
              <span className="cart-count">
                {totalItems}
              </span>
            )}
          </button>

        </div>
      </header>

      {/* HERO */}
      <section id="home" className="hero">

        <div className="container hero-grid">

          <div className="hero-content">

            <div className="eyebrow">
              FRESH • JUICY • DELICIOUS
            </div>

            <h1>
              BIG BURGER.
              <span>BIG FLAVOR.</span>
            </h1>

            <p>
              Burger premium dengan bahan fresh,
              rasa juicy, dan harga yang tetap
              bersahabat.
            </p>

            <div className="hero-buttons">
              <a
                href="#menu"
                className="btn btn-primary"
              >
                Lihat Menu
                <span>→</span>
              </a>

              <a
                href="#about"
                className="btn btn-outline"
              >
                Tentang Kami
              </a>
            </div>

            <div className="hero-info">

              <div>
                <strong>100%</strong>
                <span>Fresh</span>
              </div>

              <div>
                <strong>4.9</strong>
                <span>Rating</span>
              </div>

              <div>
                <strong>6+</strong>
                <span>Menu</span>
              </div>

            </div>

          </div>

          <div className="hero-image">

            <div className="hero-circle"></div>

            <img
              src={products[0].image}
              alt="Boss Beef Burger"
            />

            <div className="hero-card">

              <div className="hero-card-icon">
                ★
              </div>

              <div>
                <strong>Best Seller</strong>
                <span>Boss Beef</span>
              </div>

            </div>

            <div className="price-card">
              <small>START FROM</small>
              <strong>Rp25K</strong>
            </div>

          </div>

        </div>

      </section>

      {/* MENU */}
      <section id="menu" className="menu">

        <div className="container">

          <div className="section-top">

            <div>
              <div className="section-label">
                OUR MENU
              </div>

              <h2>
                Pilih Favoritmu.
              </h2>
            </div>

            <p>
              Semua menu dibuat fresh ketika
              dipesan.
            </p>

          </div>

          <div className="filters">

            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "filter active"
                    : "filter"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}

          </div>

          <div className="products">

            {filteredProducts.map((product) => (

              <article
                className="product"
                key={product.id}
              >

                <div className="product-image">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  {product.badge && (
                    <span className="badge">
                      {product.badge}
                    </span>
                  )}

                </div>

                <div className="product-body">

                  <div className="product-category">
                    {product.category}
                  </div>

                  <h3>{product.name}</h3>

                  <p>
                    {product.description}
                  </p>

                  <div className="product-footer">

                    <strong>
                      {formatPrice(product.price)}
                    </strong>

                    <button
                      onClick={() =>
                        addToCart(product)
                      }
                    >
                      + Tambah
                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* PROMO */}
      <section className="promo">

        <div className="container promo-inner">

          <div>
            <span className="promo-label">
              SPECIAL TODAY
            </span>

            <h2>
              Lapar?
              <br />
              <span>Gas BUNBOSS.</span>
            </h2>

            <p>
              Burger enak, harga bersahabat,
              bikin kenyang sampai puas.
            </p>

            <a
              href="#menu"
              className="promo-button"
            >
              Pesan Sekarang →
            </a>
          </div>

          <img
            src={products[2].image}
            alt="Double Boss Burger"
          />

        </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="about">

        <div className="container about-grid">

          <div className="about-photo">

            <img
              src={products[1].image}
              alt="BUNBOSS Burger"
            />

            <div className="about-number">
              <strong>2026</strong>
              <span>Founded</span>
            </div>

          </div>

          <div className="about-content">

            <div className="section-label">
              ABOUT BUNBOSS
            </div>

            <h2>
              Burger sederhana.
              <span>Rasa luar biasa.</span>
            </h2>

            <p>
              BUNBOSS adalah UMKM kuliner yang
              menghadirkan burger dengan rasa
              lezat, bahan berkualitas, dan harga
              yang terjangkau.
            </p>

            <p>
              Kami percaya bahwa burger enak
              tidak harus mahal. Setiap burger
              dibuat fresh agar setiap gigitan
              memberikan pengalaman yang berbeda.
            </p>

            <div className="features">

              <div>
                <span>✓</span>
                <strong>Bahan Fresh</strong>
              </div>

              <div>
                <span>✓</span>
                <strong>Harga Terjangkau</strong>
              </div>

              <div>
                <span>✓</span>
                <strong>Dibuat Fresh</strong>
              </div>

              <div>
                <span>✓</span>
                <strong>Rasa Juicy</strong>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">

        <div className="container">

          <div className="contact-title">

            <div className="section-label">
              CONTACT
            </div>

            <h2>
              Yuk, mampir ke BUNBOSS.
            </h2>

            <p>
              Kami siap bikin harimu lebih enak.
            </p>

          </div>

          <div className="contact-grid">

            <div className="contact-card">
              <div className="contact-icon">
                📍
              </div>

              <h3>Lokasi</h3>

              <p>
                Jl. Presiden Kyandra 098
                <br />
                Yogyakarta, Indonesia
              </p>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                🕐
              </div>

              <h3>Jam Buka</h3>

              <p>
                Senin - Minggu
                <br />
                10.00 - 22.00
              </p>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                📱
              </div>

              <h3>WhatsApp</h3>

              <p>
                0812-3456-7890
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer>

        <div className="container footer-inner">

          <div>
            <div className="footer-logo">
              BUN<span>BOSS</span>
            </div>

            <p>
              Big Burger. Big Flavor.
            </p>
          </div>

          <div className="footer-right">
            © 2026 BUNBOSS
          </div>

        </div>

      </footer>

      {/* CART */}
      {cartOpen && (

        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >

          <aside
            className="cart"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="cart-header">

              <div>
                <small>YOUR ORDER</small>
                <h2>Keranjang</h2>
              </div>

              <button
                className="close"
                onClick={() =>
                  setCartOpen(false)
                }
              >
                ×
              </button>

            </div>

            {cart.length === 0 ? (

              <div className="empty">

                <div className="empty-icon">
                  🛒
                </div>

                <h3>
                  Keranjang masih kosong
                </h3>

                <p>
                  Pilih burger favoritmu
                  terlebih dahulu.
                </p>

                <button
                  onClick={() => {
                    setCartOpen(false);

                    document
                      .getElementById("menu")
                      .scrollIntoView();
                  }}
                >
                  Lihat Menu
                </button>

              </div>

            ) : (

              <>

                <div className="cart-items">

                  {cart.map((item) => (

                    <div
                      className="cart-item"
                      key={item.id}
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="cart-item-info">

                        <h3>
                          {item.name}
                        </h3>

                        <strong>
                          {formatPrice(item.price)}
                        </strong>

                        <div className="quantity">

                          <button
                            onClick={() =>
                              decreaseQuantity(
                                item.id
                              )
                            }
                          >
                            −
                          </button>

                          <span>
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              increaseQuantity(
                                item.id
                              )
                            }
                          >
                            +
                          </button>

                        </div>

                      </div>

                      <button
                        className="delete"
                        onClick={() =>
                          removeItem(item.id)
                        }
                      >
                        ×
                      </button>

                    </div>

                  ))}

                </div>

                <div className="cart-bottom">

                  <div className="total">

                    <span>Total</span>

                    <strong>
                      {formatPrice(totalPrice)}
                    </strong>

                  </div>

                  <button
                    className="checkout"
                    onClick={orderWhatsApp}
                  >
                    Pesan via WhatsApp →
                  </button>

                </div>

              </>

            )}

          </aside>

        </div>

      )}

    </div>
  );
}

export default App;