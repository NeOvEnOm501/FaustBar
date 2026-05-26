import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styles from './Hero.module.css';

const Hero = ({ onBookingClick }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Параллакс для фона: двигается медленнее скролла
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  // Параллакс для текста: двигается быстрее
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  return (
    <section ref={containerRef} id="hero" className={styles.hero}>
      {/* Фоновый слой с градиентом и шумом */}
      <motion.div 
        className={styles.background}
        style={{ y: backgroundY }}
      >
        <div className={styles.gradientOverlay} />
        <div className={styles.noise} />
      </motion.div>

      {/* Контент */}
      <motion.div 
        className={styles.content}
        style={{ y: textY }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          ИСКУССТВО
          <span className={styles.titleAccent}>ТЬМЫ</span>
        </motion.h1>

        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          Мистический бар в сердце Белгорода
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          <motion.button 
            className={styles.cta}
            whileHover={{ scale: 1.05, backgroundColor: 'var(--color-red)', borderColor: 'var(--color-red)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onBookingClick}
          >
            Погрузиться
          </motion.button>

        </motion.div>
      </motion.div>

      {/* Декоративные элементы */}
      <div className={styles.decorLeft} />
      <div className={styles.decorRight} />

      <div className={styles.floatingOrb1} />
      <div className={styles.floatingOrb2} />
    </section>
  );
};

export default Hero;