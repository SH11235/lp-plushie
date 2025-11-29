import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import styles from './CTA.module.css';

const product = {
  id: 'plushie-001',
  name: 'てのひらサイズ ぬいぐるみ',
  price: 1980,
  image: '/placeholder.svg',
};

export default function CTA() {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem, openCart } = useCart();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const handleAddToCart = () => {
    addItem(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      openCart();
    }, 800);
  };

  const decrementQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const incrementQuantity = () => {
    if (quantity < 10) setQuantity(quantity + 1);
  };

  return (
    <section className={`section ${styles.cta}`} ref={ref}>
      <div className={styles.background}>
        <div className={styles.pattern} />
      </div>

      <div className="container">
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className={styles.badge}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            数量限定
          </motion.span>

          <h2 className={styles.title}>
            今すぐ手に入れよう
          </h2>

          <p className={styles.description}>
            大人気につき在庫わずか！
            <br />
            売り切れ前にお早めにご購入ください。
          </p>

          <div className={styles.priceBox}>
            <div className={styles.price}>
              <span className={styles.priceValue}>¥1,980</span>
              <span className={styles.priceTax}>税込</span>
            </div>
            <span className={styles.shipping}>送料無料</span>
          </div>

          <div className={styles.actions}>
            <div className={styles.quantitySelector}>
              <span className={styles.quantityLabel}>数量</span>
              <div className={styles.quantityControls}>
                <motion.button
                  className={styles.quantityButton}
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  -
                </motion.button>
                <span className={styles.quantityValue}>{quantity}</span>
                <motion.button
                  className={styles.quantityButton}
                  onClick={incrementQuantity}
                  disabled={quantity >= 10}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  +
                </motion.button>
              </div>
            </div>

            <motion.button
              className={`btn btn-primary ${styles.addButton} ${isAdded ? styles.added : ''}`}
              onClick={handleAddToCart}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isAdded}
            >
              {isAdded ? (
                <>
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  >
                    ✓
                  </motion.span>
                  カートに追加しました
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  カートに追加
                </>
              )}
            </motion.button>
          </div>

          <div className={styles.trust}>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>🚚</span>
              <span>送料無料</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>🔒</span>
              <span>安全なお支払い</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>📦</span>
              <span>3日以内に発送</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
