import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import styles from './ProductDetails.module.css';

const images = [
  { id: 1, label: '正面' },
  { id: 2, label: '横' },
  { id: 3, label: '後ろ' },
  { id: 4, label: 'サイズ比較' },
];

const specs = [
  { label: 'サイズ', value: '約 W80 × H80 × D50 mm' },
  { label: '素材', value: 'ポリエステル（マイクロファイバー）' },
  { label: '中綿', value: 'ポリエステル綿' },
  { label: '対象年齢', value: '6歳以上' },
];

export default function ProductDetails() {
  const [activeImage, setActiveImage] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="product" className={`section ${styles.details}`}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <span className={styles.label}>DETAILS</span>
          <h2 className={styles.title}>商品詳細</h2>
        </motion.div>

        <div className={styles.content}>
          <motion.div
            className={styles.gallery}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.mainImage}>
              <motion.div
                className={styles.imagePlaceholder}
                key={activeImage}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <span className={styles.placeholderIcon}>🧸</span>
                <span className={styles.placeholderText}>
                  {images[activeImage].label}
                </span>
              </motion.div>
            </div>

            <div className={styles.thumbnails}>
              {images.map((image, index) => (
                <motion.button
                  key={image.id}
                  className={`${styles.thumbnail} ${
                    activeImage === index ? styles.active : ''
                  }`}
                  onClick={() => setActiveImage(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className={styles.thumbIcon}>🧸</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.info}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className={styles.productName}>
              てのひらサイズ ぬいぐるみ
            </h3>
            <p className={styles.productDescription}>
              人気キャラクターがてのひらサイズのぬいぐるみになって登場！
              ふわふわの肌触りで、いつでもどこでも一緒にお出かけできます。
              デスクに飾ったり、カバンにつけたり、楽しみ方は自由自在。
            </p>

            <div className={styles.price}>
              <span className={styles.priceLabel}>価格</span>
              <span className={styles.priceValue}>¥1,980</span>
              <span className={styles.priceTax}>（税込）</span>
            </div>

            <div className={styles.specs}>
              <h4 className={styles.specsTitle}>仕様</h4>
              <dl className={styles.specsList}>
                {specs.map((spec, index) => (
                  <motion.div
                    key={spec.label}
                    className={styles.specItem}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  >
                    <dt className={styles.specLabel}>{spec.label}</dt>
                    <dd className={styles.specValue}>{spec.value}</dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
