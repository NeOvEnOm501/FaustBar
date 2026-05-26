import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './Contacts.module.css';

const Contacts = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} id="contacts" className={styles.contacts}>
      <div className={styles.container}>
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          КОНТАКТЫ
        </motion.h2>

        <div className={styles.grid}>
          {/* Левая колонка — информация */}
          <motion.div 
            className={styles.info}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Адрес</span>
              <span className={styles.infoValue}>г. Белгород, ул. Мистическая, 13</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Время работы</span>
              <span className={styles.infoValue}>Пн–Чт: 18:00 – 02:00<br />Пт–Сб: 18:00 – 05:00<br />Вс: выходной</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Телефон</span>
              <span className={styles.infoValue}>+7 (4722) 123-456</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Email</span>
              <span className={styles.infoValue}>hello@faust.bar</span>
            </div>

            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink}>VK</a>
              <a href="#" className={styles.socialLink}>TG</a>
              <a href="#" className={styles.socialLink}>IG</a>
            </div>
          </motion.div>

          {/* Правая колонка — карта (заглушка) */}
          <motion.div 
            className={styles.map}
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className={styles.mapPlaceholder}>
              {/* Здесь будет настоящая карта (например, Яндекс.Карты) */}
                <iframe 
                    title="Карта бара Фауст"
                    src="https://yandex.ru/map-widget/v1/?text=Белгород%2C%20Народный%20бульвар%2C%2080Б&z=17"
                    width="100%" 
                    height="100%" 
                    frameBorder="0"
                    allowFullScreen
                    style={{ 
                    border: 0,
                    filter: 'grayscale(100%) invert(90%)' // для стилизации под ваш дизайн
                    }}
                />
            </div>
          </motion.div>
        </div>
      </div>

        <div className={styles.floatingCube1} />
        <div className={styles.floatingCube2} />
    </section>
  );
};

export default Contacts;