// src/pages/BrandPage.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../CartContext"; 
import styles from '../styles/BrandPage.module.css';

export default function BrandPage() {
  const { brandName } = useParams();
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const { cart, addToCart, removeFromCart, clearCart } = useContext(CartContext);
  const [cartOpen, setCartOpen] = useState(false);

  const brandKey = decodeURIComponent(brandName).toLowerCase();

  const brandLogos = {
    zara: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg",
    nike: "https://www.esko.com/static/uploads/2024/02/nike-logo-1536x864.png",
    adidas: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
    "massimo dutti": "https://upload.wikimedia.org/wikipedia/commons/7/74/Massimo_Dutti.png",
    mango: "../a.png",
    lacoste: "https://files.sikayetvar.com/lg/cmp/28/285450.svg?1691998772",
  };

  const bannerStyles = {
    zara: styles.zara,
    nike: styles.nike,
    adidas: styles.adidas,
    "massimo dutti": styles.massimo,
  };

  useEffect(() => {
    setLoading(true);
    let url = "";
    switch (brandKey) {
      case "zara":
        url = "https://68288b7c6075e87073a41bab.mockapi.io/ZaraStore";
        break;
      case "nike":
        url = "https://68c8141e5d8d9f5147343917.mockapi.io/NikeStore";
        break;
      case "adidas":
        url = "https://68288b7c6075e87073a41bab.mockapi.io/AdidasStore";
        break;
     case "mango":
      url="https://68d116b3e6c0cbeb39a37b44.mockapi.io/Mango";
      break;
      case "lacoste":
        url="https://68d116b3e6c0cbeb39a37b44.mockapi.io/Lacoste";
        break;
        default:
        url = "https://fakestoreapi.com/products";
        break;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        const list = data.products || data || [];
        setProducts(list);
        setFiltered(list);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [brandKey]);

  const handleFilter = ({ query, price, category, sort }) => {
    let data = [...products];
    if (query)
      data = data.filter((p) =>
        (p.title || p.name || "").toLowerCase().includes(query.toLowerCase())
      );
    if (price === "low") data = data.filter((p) => p.price < 50);
    if (price === "mid") data = data.filter((p) => p.price >= 50 && p.price <= 150);
    if (price === "high") data = data.filter((p) => p.price > 150);
    if (category !== "all")
      data = data.filter((p) =>
        (p.title || p.name || "").toLowerCase().includes(category.toLowerCase())
      );
    if (sort === "asc") data.sort((a, b) => a.price - b.price);
    if (sort === "desc") data.sort((a, b) => b.price - a.price);
    setFiltered(data);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className={styles.page}>
      <div className={`${styles.banner} ${bannerStyles[brandKey] || ""}`}>
        <img src={brandLogos[brandKey]} alt={brandKey} className={styles.logo} />
        <button className={styles.cartBtn} onClick={() => setCartOpen(true)}>
          🛒 {cart.length}
        </button>
      </div>

      {cartOpen && (
        <div className={styles.cartOverlay} onClick={() => setCartOpen(false)}>
          <div className={styles.cartPanel} onClick={(e) => e.stopPropagation()}>
            <h3>🛒 Ваша корзина</h3>
            {cart.length === 0 ? (
              <p>Корзина пустая</p>
            ) : (
              <ul className={styles.cartList}>
                {cart.map((item, i) => (
                  <li key={i} className={styles.cartItem}>
                    <span>{item.title || item.name}</span>
                    <span>{item.price}$</span>
                    <div className={styles.cartBtns}>
                      <button onClick={() => removeFromCart(i)}>✖</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <div className={styles.cartFooter}>
              <p>
                <b>Итого: {totalPrice}$</b>
              </p>
              <button className={styles.checkoutBtn}>Оформить заказ</button>
              {cart.length > 0 && (
                <button onClick={clearCart} className={styles.clearBtn}>
                  Очистить
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className={styles.filters}>
        <Filters onFilter={handleFilter} />
      </div>

      {loading ? (
        <p>Загрузка...</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((p, i) => (
            <div key={p.id || i}>
              <ProductCard product={p} />
              <button className={styles.addBtn} onClick={() => addToCart(p)}>
                В корзину
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
