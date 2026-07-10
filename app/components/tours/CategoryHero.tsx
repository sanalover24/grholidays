'use client';

import React from 'react';
import styles from './CategoryHero.module.css';
import { motion } from 'framer-motion';

interface CategoryHeroProps {
  title: string;
  imageSrc: string;
  description: string;
}

export default function CategoryHero({ title, imageSrc, description }: CategoryHeroProps) {
  return (
    <section className={styles.heroSection}>
      <div className={styles.imageContainer}>
        <img
          src={imageSrc}
          alt={title}
          className={styles.heroImage}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.contentContainer}>
        <div className={styles.breadcrumbs}>
          <span>Home</span> &gt; <span>Tours</span> &gt; <span className={styles.activeCrumb}>{title}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={styles.heroContent}
        >
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
        </motion.div>
      </div>
    </section>
  );
}
