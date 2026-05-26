import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import styles from './BookingModal.module.css';

const BookingModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    comment: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Здесь можно отправить данные (пока просто закроем)
    console.log('Бронирование:', formData);
    onClose();
    alert('Заявка отправлена (демо-режим)');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modal}
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeBtn} onClick={onClose}>×</button>
            <h2 className={styles.title}>Забронировать стол</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <input
                type="text"
                name="name"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={handleChange}
                required
                className={styles.input}
              />
              <input
                type="tel"
                name="phone"
                placeholder="Телефон"
                value={formData.phone}
                onChange={handleChange}
                required
                className={styles.input}
              />
              <div className={styles.row}>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className={styles.input}
                />
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className={styles.input}
                />
              </div>
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className={styles.input}
              >
                {[1,2,3,4,5,6].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'гость' : 'гостей'}</option>
                ))}
              </select>
              <textarea
                name="comment"
                placeholder="Пожелания (необязательно)"
                value={formData.comment}
                onChange={handleChange}
                rows="3"
                className={styles.textarea}
              />
              <motion.button
                type="submit"
                className={styles.submitBtn}
                whileHover={{ scale: 1.02, backgroundColor: 'var(--color-red)' }}
                whileTap={{ scale: 0.98 }}
              >
                Забронировать
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;