import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './Features.module.css';

const features = [
  {
    icon: '✋',
    title: '手のひらサイズ',
    description: '約8cmのコンパクトサイズ。ポケットやカバンに入れていつでも一緒に。',
  },
  {
    icon: '🧵',
    title: 'こだわりの素材',
    description: '肌触り抜群のマイクロファイバー生地を使用。ずっと触っていたくなる柔らかさ。',
  },
  {
    icon: '💖',
    title: '細部まで再現',
    description: '表情やポーズなど、キャラクターの魅力を細部まで丁寧に再現しました。',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" className={`section ${styles.features}`}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <span className={styles.label}>FEATURES</span>
          <h2 className={styles.title}>3つのこだわり</h2>
          <p className={styles.subtitle}>
            愛着の湧く、特別なぬいぐるみを目指しました
          </p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={styles.card}
              variants={cardVariants}
              whileHover={{
                y: -10,
                boxShadow: '0 20px 40px rgba(255, 182, 193, 0.3)',
              }}
            >
              <motion.div
                className={styles.iconWrapper}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <span className={styles.icon}>{feature.icon}</span>
              </motion.div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
