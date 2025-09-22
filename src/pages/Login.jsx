import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import styles from "../styles/form.module.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const loggedUser = await login(form.email, form.password);

      if (loggedUser.role === "admin") {
        navigate("/admin");
      } else if (loggedUser.role === "покупатель") {
        navigate("/UserCabinet");
      } else {
        setError("Неизвестная роль пользователя");
      }
    } catch (err) {
      console.error("Ошибка входа:", err);
      setError("Неверный email или пароль");
    }
  };

  const quickLoginUser = async () => {
    setError("");
    try {
      const loggedUser = await login(form.email, form.password);

      if (loggedUser.role === "покупатель") {
        navigate("/UserCabinet");
      } else {
        setError("Ошибка: эта кнопка только для покупателей!");
      }
    } catch (err) {
      console.error("Ошибка входа:", err);
      setError("Неверный email или пароль");
    }
  };

  const quickLoginAdmin = async () => {
    setError("");
    try {
      const loggedUser = await login(form.email, form.password);

      if (loggedUser.role === "admin") {
        navigate("/admin");
      } else {
        setError("Ошибка: эта кнопка только для админов!");
      }
    } catch (err) {
      console.error("Ошибка входа:", err);
      setError("Неверный email или пароль");
    }
  };

  return (
    <div className={styles.wrapper}>
      <h2>Вход</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Пароль"
          value={form.password}
          onChange={handleChange}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Войти
        </button>
      </form>

      {error && <p className={styles.error}>{error}</p>}

      <div style={{ marginTop: "15px", textAlign: "center" }}>
        <p>Нет аккаунта?</p>
        <Link to="/register">
          <button className={styles.button}>Зарегистрироваться</button>
        </Link>
      </div>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <p>Быстрый вход:</p>
        <button
          onClick={quickLoginAdmin}
          className={`${styles.quickBtn} ${styles.quickBtnAdmin}`}
        >
          🛡️ Войти как Админ
        </button>
        <button
          onClick={quickLoginUser}
          className={`${styles.quickBtn} ${styles.quickBtnUser}`}
        >
          🛍️ Войти как Покупатель
        </button>
      </div>
    </div>
  );
}
