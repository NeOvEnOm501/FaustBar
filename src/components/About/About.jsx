import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import styles from './About.module.css';

const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className={styles.about}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.container}>
        <motion.div
          className={styles.textColumn}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
        >
          <motion.h2 variants={fadeInUp} className={styles.title}>
            CONCEPT
          </motion.h2>
          <motion.div variants={fadeInUp} className={styles.divider} />
          <motion.p variants={fadeInUp} className={styles.paragraph}>
            «Фауст» — это не просто бар. Это место, где границы между реальностью и мифом стираются.
            Вдохновлённый гётевской трагедией, наш бар предлагает вам стать частью истории, где каждый
            коктейль — это сделка с неизведанным, а каждый вечер — новое измерение.
          </motion.p>
          <motion.p variants={fadeInUp} className={styles.paragraph}>
            Мы соединили мракобесие прошлого с футуристической эстетикой. Тёмные тона, живые огни,
            полупрозрачные структуры и авторская кухня — всё это ждёт вас в самом сердце Белгорода.
          </motion.p>
          <motion.div variants={fadeInUp} className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>20+</span>
              <span className={styles.statLabel}>авторских коктейлей</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>365</span>
              <span className={styles.statLabel}>дней мистики</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.visualColumn}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className={styles.visualBox}>
            <div className={styles.circle} />
            <div className={styles.lineVertical} />
            <div className={styles.lineHorizontal} />
            <div className={styles.glitch} />
          </div>
        </motion.div>
      </div>

      {/* Декоративные элементы с параллаксом */}
      <div
        className={styles.floatingRect1}
        style={{
          transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px) rotate(15deg)`
        }}
      />
      <div
        className={styles.floatingRect2}
        style={{
          transform: `translate(${mousePosition.x * -10}px, ${mousePosition.y * -10}px) rotate(-10deg)`
        }}
      />

      <div className={styles.bottomGlow} />
    </section>
  );
};

export default About;