import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "../styles/AdminDashboard.module.css";

export default function AdminDashboard() {
  const { user, role, logout } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("stats"); 
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  const navigate = useNavigate();

  useEffect(() => {
    if (role !== "admin") {
      navigate("/");
    } else {
      fetchUsers();
      fetchProducts();
      fetchOrders();
    }
  }, [role, navigate]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "https://68c8141e5d8d9f5147343917.mockapi.io/RegisterUsersInMySite"
      );
      setUsers(res.data);
    } catch (err) {
      console.error("Ошибка загрузки пользователей", err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "https://68c8141e5d8d9f5147343917.mockapi.io/Products"
      );
      setProducts(res.data);
    } catch (err) {
      console.error("Ошибка загрузки товаров", err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "https://68c8141e5d8d9f5147343917.mockapi.io/Orders"
      );
      setOrders(res.data);
    } catch (err) {
      console.error("Ошибка загрузки заказов", err);
    }
  };

  const deleteUser = async (id) => {
    await axios.delete(
      `https://68c8141e5d8d9f5147343917.mockapi.io/RegisterUsersInMySite/${id}`
    );
    fetchUsers();
  };

  const toggleRole = async (id, currentRole) => {
    const newRole = currentRole === "admin" ? "user" : "admin";
    await axios.put(
      `https://68c8141e5d8d9f5147343917.mockapi.io/RegisterUsersInMySite/${id}`,
      { role: newRole }
    );
    fetchUsers();
  };

  const deleteProduct = async (id) => {
    await axios.delete(
      `https://68c8141e5d8d9f5147343917.mockapi.io/Products/${id}`
    );
    fetchProducts();
  };

  const stats = {
    users: users.length,
    products: products.length,
    orders: orders.length,
    revenue: orders.reduce((sum, o) => sum + (o.total || 0), 0),
  };

  const toggleTheme = () => {
    setDarkMode((prev) => {
      localStorage.setItem("darkMode", !prev);
      return !prev;
    });
  };

  return (
    <div className={`${styles.dashboard} ${darkMode ? styles.dark : ""}`}>
      <div className={styles.header}>
        <h1>Админ-панель</h1>
        <button onClick={toggleTheme} className={styles.themeBtn}>
          {darkMode ? "☀️ Светлая" : "🌙 Тёмная"}
        </button>
      </div>

      <p>Добро пожаловать, {user?.displayName || user?.email} 👑</p>

      <button onClick={logout} className={styles.logoutBtn}>
        🚪 Выйти
      </button>

      <div className={styles.tabs}>
        <button
          className={`${styles.tabBtn} ${
            activeTab === "stats" ? styles.activeTab : ""
          }`}
          onClick={() => setActiveTab("stats")}
        >
          📊 Статистика
        </button>
        <button
          className={`${styles.tabBtn} ${
            activeTab === "users" ? styles.activeTab : ""
          }`}
          onClick={() => setActiveTab("users")}
        >
          👤 Пользователи
        </button>
        <button
          className={`${styles.tabBtn} ${
            activeTab === "products" ? styles.activeTab : ""
          }`}
          onClick={() => setActiveTab("products")}
        >
          🛒 Товары
        </button>
        <button
          className={`${styles.tabBtn} ${
            activeTab === "orders" ? styles.activeTab : ""
          }`}
          onClick={() => setActiveTab("orders")}
        >
          📦 Заказы
        </button>
      </div>

      {activeTab === "stats" && (
        <div className={styles.stats}>
          <div className={styles.card}>👤 Пользователи: {stats.users}</div>
          <div className={styles.card}>🛒 Товары: {stats.products}</div>
          <div className={styles.card}>📦 Заказы: {stats.orders}</div>
          <div className={styles.card}>💰 Выручка: {stats.revenue} $</div>
        </div>
      )}

      {activeTab === "users" && (
        <div>
          <h2>👤 Пользователи</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Имя</th>
                <th>Email</th>
                <th>Роль</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>
                    {u.name} {u.surname}
                  </td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <button
                      className={styles.btnBlue}
                      onClick={() => toggleRole(u.id, u.role)}
                    >
                      🔄 Сменить роль
                    </button>
                    <button
                      className={styles.btnRed}
                      onClick={() => deleteUser(u.id)}
                    >
                      ❌ Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "products" && (
        <div>
          <h2>🛒 Товары</h2>
          <ul>
            {products.map((p) => (
              <li key={p.id} className={styles.listItem}>
                {p.title} - {p.price} $
                <button
                  className={styles.btnRed}
                  onClick={() => deleteProduct(p.id)}
                >
                  ❌ Удалить
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === "orders" && (
        <div>
          <h2>📦 Заказы</h2>
          <ul>
            {orders.map((o) => (
              <li key={o.id} className={styles.listItem}>
                <b>{o.userEmail}</b> | Сумма: {o.total} $ | Статус: {o.status}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
