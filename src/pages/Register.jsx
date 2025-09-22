import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { toast } from "react-toastify";
import axios from "axios";
import styles from "../styles/form.module.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    surname: "",
    phone: "",
    address: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      await updateProfile(userCred.user, {
        displayName: `${form.name} ${form.surname}`,
      });

      await axios.post(
        "https://68c8141e5d8d9f5147343917.mockapi.io/RegisterUsersInMySite",
        {
          name: form.name,
          surname: form.surname,
          phone: form.phone,
          address: form.address,
          email: form.email,
          password: form.password, 
          role: "user", 
        }
      );

      toast.success("Регистрация успешна! Теперь войдите.");
      navigate("/login");
    } catch (err) {
      toast.error("Ошибка: " + err.message);
    }
  };

  return (
    <div className={styles.wrapper}>
      <h2>Регистрация</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Имя"
          value={form.name}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="surname"
          placeholder="Фамилия"
          value={form.surname}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="phone"
          placeholder="Телефон"
          value={form.phone}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="address"
          placeholder="Адрес"
          value={form.address}
          onChange={handleChange}
          className={styles.input}
        />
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
          🛍️ Зарегистрироваться как покупатель
        </button>
      </form>
      <p>
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </div>
  );  
}
