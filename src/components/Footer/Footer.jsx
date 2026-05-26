import { motion } from 'framer-motion';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.logo}>
            <span className={styles.logoText}>ФАУСТ</span>
            <span className={styles.logoDot}>•</span>
          </div>
          <nav className={styles.nav}>
            <a href="#about" className={styles.navLink}>Концепция</a>
            <a href="#menu" className={styles.navLink}>Меню</a>
            <a href="#contacts" className={styles.navLink}>Контакты</a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2026 Бар «Фауст». Все права защищены.</p>
          <p className={styles.credits}>
            Сайт создан с <span className={styles.heart}>❤</span> для ценителей мистики
          </p>
        </div>
      </div>

      {/* Декоративная линия */}
      <div className={styles.glowLine} />

        <div className={styles.floatingDot1} />
        <div className={styles.floatingDot2} />
    </footer>
  );
};

export default Footer;