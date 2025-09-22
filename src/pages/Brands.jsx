import { Link } from "react-router-dom";
import styles from "../styles/Brands.module.css";

const brands = [
  {
    name: "Zara",
    desc: "Модная одежда и аксессуары",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg",
    color: "rgba(0,0,0,0.6)"
  },
  {
    name: "Nike",
    desc: "Спортивная одежда и обувь",
    logo: "https://www.esko.com/static/uploads/2024/02/nike-logo-1536x864.png",
    color: "rgba(0, 200, 0, 0.6)"
  },
  {
    name: "Adidas",
    desc: "Экипировка и lifestyle",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
    color: "rgba(0, 100, 255, 0.6)"
  },
  {
    name: "Massimo Dutti",
    desc: "Премиальная классика",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/74/Massimo_Dutti.png",
    color: "rgba(200, 160, 50, 0.6)"
  },
  {
    name: "Mango",
    desc: "Современная одежда и аксессуары",
    logo: "./a.png",
    color: "rgba(255, 140, 0, 0.6)"
  },
  {
    name: "Club",
    desc: "Стильная одежда в кэжуал стиле",
    logo: "https://hilltownkucukyali.com/storage/hilltownkucukyali/store/June2024/beymen-club.png",
    color: "rgba(150, 75, 0, 0.6)"
  },
  {
    name: "H&M",
    desc: "Модная и доступная одежда",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg",
    color: "rgba(200, 0, 0, 0.6)"
  },
  {
    name: "Zara Home",
    desc: "Товары для дома и декора",
    logo: "https://www.tcmall.uz/_next/image?url=https%3A%2F%2Ftcmall.uz%2Fstrapi%2Fuploads%2FZara_Home_Logo_removebg_preview_25e43e6114.png&w=1920&q=75",
    color: "rgba(100, 100, 100, 0.6)"
  },
  {
    name: "Lacoste",
    desc: "Одежда и обувь в спортивном стиле",
    logo: "https://files.sikayetvar.com/lg/cmp/28/285450.svg?1691998772",
    color: "rgba(0, 150, 0, 0.6)"
  },
  {
    name: "Victoria's Secret",
    desc: "Женское белье и косметика",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Victoria%E2%80%99s_Secret_%28logo%2C_2021%29.svg/2560px-Victoria%E2%80%99s_Secret_%28logo%2C_2021%29.svg.png",
    color: "rgba(255, 105, 180, 0.6)"
  },
  {
    name: "Oysho",
    desc: "Женская одежда, белье и спорт",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Oysho_logo.png/330px-Oysho_logo.png",
    color: "rgba(255, 182, 193, 0.6)"
  },
  {
    name: "Machka",
    desc: "Женская мода и премиум стиль",
    logo: "https://files.sikayetvar.com/lg/cmp/29/2902.svg?1522650125",
    color: "rgba(160, 82, 45, 0.6)"
  },
  {
    name: "Gucci",
    desc: "Итальянская роскошь и мода",
    logo: "https://toppng.com/uploads/preview/gucci-logo-png-file-11659952829iga3ljb6ic.png",
    color: "rgba(0, 0, 0, 0.6)"
  },
  {
    name: "Louis Vuitton",
    desc: "Французский люкс и аксессуары",
    logo: "./b.png",
    color: "rgba(139, 69, 19, 0.6)"
  },
  {
    name: "Calvin Klein Jeans",
    desc: "Американский деним и стиль",
    logo: "https://cdn.freebiesupply.com/logos/thumbs/2x/calvin-klein-logo.png",
    color: "rgba(70, 70, 70, 0.6)"
  },
  {
    name: "Ipekyol",
    desc: "Женская мода и аксессуары",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/91/Ipekyol-logo.svg",
    color: "rgba(128, 0, 128, 0.6)"
  },
  {
    name: "Crocs",
    desc: "Обувь для комфорта и отдыха",
    logo: "https://static.cdnlogo.com/logos/c/79/crocs-wordmark.svg",
    color: "rgba(0, 128, 0, 0.6)"
  },
  {
    name: "Tommy Hilfiger",
    desc: "Американская классика и стиль",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Tommy_Hilfiger_Logo.png/2560px-Tommy_Hilfiger_Logo.png",
    color: "rgba(0, 0, 139, 0.6)"
  },
  {
    name: "U.S. Polo Assn.",
    desc: "Классическая американская одежда",
    logo: "https://vectorseek.com/wp-content/uploads/2023/07/U.S.-Polo-Assn.-Logo-Vector.svg--300x180.png",
    color: "rgba(139, 0, 0, 0.6)"
  }
];




export default function Brands() {
  return (
    <div className={styles.wrap}>
      <h2>Бренды</h2>
      <div className={styles.cards}>
        {brands.map((b) => (
          <div
            key={b.name}
            className={styles.card}
            style={{ "--glow-color": b.color }}
          >
            <img src={b.logo} alt={b.name} className={styles.logo} />
            <h3>{b.name}</h3>
            <p>{b.desc}</p>
            <Link to={`/brands/${encodeURIComponent(b.name.toLowerCase())}`}>
              Перейти →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
