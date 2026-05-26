import { motion } from 'framer-motion';
import styles from './BackgroundDecor.module.css';

const BackgroundDecor = () => {
  return (
    <div className={styles.decor}>
      {/* Анимированные круги */}
      <motion.div
        className={styles.circle1}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          x: ['-10%', '10%', '-10%'],
          y: ['-10%', '10%', '-10%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
      <motion.div
        className={styles.circle2}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.05, 0.15, 0.05],
          x: ['5%', '-5%', '5%'],
          y: ['5%', '-5%', '5%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
      {/* Сетка */}
      <div className={styles.grid} />
      {/* Линии */}
      <div className={styles.line1} />
      <div className={styles.line2} />
    </div>
  );
};

export default BackgroundDecor;