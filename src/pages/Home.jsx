import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "../styles/Home.module.css";

export default function Home() {
  const slides = [
    {
      id: 1,
      image: "https://source.unsplash.com/1200x400/?fashion",
      title: "Новые коллекции",
      link: "/brands",
    },
    {
      id: 2,
      image: "https://source.unsplash.com/1200x400/?shoes",
      title: "Обувь",
      link: "/brands",
    },
    {
      id: 3,
      image: "https://source.unsplash.com/1200x400/?store",
      title: "Популярные бренды",
      link: "/brands",
    },
  ];

  const brands = [
    { name: "Zara", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg" },
    { name: "Nike", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
    { name: "Adidas", logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" },
    { name: "Massimo Dutti", logo: "https://upload.wikimedia.org/wikipedia/commons/7/74/Massimo_Dutti.png" },

  ];
  const brands2 = [
    { name: "Zara", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg" },
    { name: "Nike", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
    { name: "Adidas", logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" },
    { name: "Massimo Dutti", logo: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Massimo_Dutti_Logo.svg" },
    { name: "Mango", logo: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Mango_Logo.svg" },
    { name: "Club", logo: "https://hilltownkucukyali.com/storage/hilltownkucukyali/store/June2024/beymen-club.png" },
    { name: "H&M", logo: "https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg" },
    { name: "Zara Home", logo: "https://www.tcmall.uz/_next/image?url=https%3A%2F%2Ftcmall.uz%2Fstrapi%2Fuploads%2FZara_Home_Logo_removebg_preview_25e43e6114.png&w=1920&q=75" },
    { name: "Lacoste", logo: "https://files.sikayetvar.com/lg/cmp/28/285450.svg?1691998772" },
    { name: "Victoria’s Secret", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Victoria%E2%80%99s_Secret_%28logo%2C_2021%29.svg/2560px-Victoria%E2%80%99s_Secret_%28logo%2C_2021%29.svg.png" },
  ];


  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className={styles.home}>
    <section className={styles.introSection}>
      <div className={styles.container}>
        <div className={styles.introduction}>
          <h1>Добро пожаловать в MultiBrand Store</h1>
          <h3>В этом магазине вы можете покупать разные предметы разных и популярных брендов</h3>
        </div>
      </div>
    </section>
      <section className={styles.sliderSection}>
        <div className={styles.slider}>
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`${styles.slide} ${index === current ? styles.active : ""}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className={styles.slideContent}>
                <h2>{slide.title}</h2>
                <Link to={slide.link} className={styles.slideBtn}>
                  Перейти
                </Link>
              </div>
            </div>
          ))}

          <div className={styles.dots}>
            {slides.map((_, index) => (
              <span
                key={index}
                className={`${styles.dot} ${index === current ? styles.activeDot : ""}`}
                onClick={() => setCurrent(index)}
              >
                <span className={styles.progress}></span>
              </span>
            ))}
          </div>
        </div>

        <div className={styles.brandsAside}>
          {brands2.map((b) => (
            <div key={b.name} className={styles.brandItem}>
              <img src={b.logo} alt={b.name} />
              <span>{b.name}</span>
            </div>
          ))}
        </div>
      </section>


      <section className={styles.brands}>
        <h2>Популярные бренды</h2>
        <div className={styles.brandsGrid}>
          {brands.map((b, i) => (
            <div key={b.name} className={`${styles.brandCard} ${styles['brand' + i]}`}>
              <img src={b.logo} alt={b.name} />
              <span>{b.name}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
