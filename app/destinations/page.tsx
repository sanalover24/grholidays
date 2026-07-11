"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './destinations.module.css';
import DestinationsComponent from '../components/Destinations';

export default function DestinationsPage() {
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
          <h1 className={styles.heroTitle}>Our Destinations</h1>
          <p className={styles.heroSubtitle}>Explore the varied landscapes and vibrant cities of Sri Lanka.</p>
        </motion.div>
      </section>

      <DestinationsComponent />
    </main>
  );
}
