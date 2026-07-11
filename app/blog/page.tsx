"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './blog.module.css';
import BlogComponent from '../components/Blog';

export default function BlogPage() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <motion.div 
          className={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className={styles.heroTitle}>Travel Insights</h1>
          <p className={styles.heroSubtitle}>Stories, tips, and inspiration from our travel experts.</p>
        </motion.div>
      </section>

      <BlogComponent />
    </main>
  );
}
