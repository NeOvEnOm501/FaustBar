import { motion } from 'framer-motion';
import { useState } from 'react';
import styles from './Header.module.css';

const Header = ({ onBookingClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    { name: 'Концепция', href: '#about' },
    { name: 'Коктейли', href: '#menu' },
    { name: 'Контакты', href: '#contacts' }
  ];

  return (
    <motion.header 
      className={styles.header}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoText}>ФАУСТ</span>
          <span className={styles.logoDot}>•</span>
        </div>

        {/* Десктопная навигация */}
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              className={styles.navLink}
              whileHover={{ scale: 1.05, color: 'var(--color-red)' }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* Кнопка бронирования (десктоп) */}
        <motion.button 
          className={styles.ctaButton}
          whileHover={{ scale: 1.05, backgroundColor: 'var(--color-burgundy)' }}
          whileTap={{ scale: 0.95 }}
          onClick={onBookingClick}
        >
          Забронировать
        </motion.button>

        {/* Бургер-иконка для мобильных */}
        <button 
          className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Меню"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Мобильное меню */}
      {isMenuOpen && (
        <motion.div 
          className={styles.mobileMenu}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <nav className={styles.mobileNav}>
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={styles.mobileNavLink}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <button 
              className={styles.mobileCta}
              onClick={() => {
                setIsMenuOpen(false);
                onBookingClick();
              }}
            >
              Забронировать
            </button>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;