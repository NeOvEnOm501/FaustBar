import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './Menu.module.css';

// Вымышленные данные меню (коктейли)
const menuItems = [
  {
    id: 1,
    name: 'Фауст',
    description: 'Джин, вермут, абсент, чёрный трюфель',
    price: '690 ₽',
    color: 'var(--color-red)'
  },
  {
    id: 2,
    name: 'Мефистофель',
    description: 'Ром, маракуйя, имбирь, ангостура',
    price: '750 ₽',
    color: 'var(--color-burgundy)'
  },
  {
    id: 3,
    name: 'Гретхен',
    description: 'Водка, личи, розовый перец, лайм',
    price: '650 ₽',
    color: 'var(--color-red-light)'
  },
  {
    id: 4,
    name: 'Вальпургиева ночь',
    description: 'Текила, халапеньо, кордиал, лайм',
    price: '720 ₽',
    color: 'var(--color-red)'
  }
];

const Menu = ({ onBookingClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const handleCardClick = (itemName) => {
    onBookingClick(); // пока просто откроем форму
  };

  return (
    <section ref={ref} id="menu" className={styles.menu}>
      <div className={styles.container}>
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          SIGNATURE COCKTAILS
        </motion.h2>

        <div className={styles.grid}>
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={styles.card}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: `0 10px 30px ${item.color}30`,
                borderColor: item.color
              }}
              onClick={() => handleCardClick(item.name)}
            >
              <div className={styles.cardGlow} style={{ background: item.color }} />
              <h3 className={styles.cardTitle}>{item.name}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
              <div className={styles.cardFooter}>
                <span className={styles.cardPrice}>{item.price}</span>
                <span className={styles.cardOrder}>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className={styles.floatingLine1} />
      <div className={styles.floatingLine2} />
    </section>

    
  );
};

export default Menu;