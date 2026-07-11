"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './experiences.module.css';
import SignatureExperiences from '../components/SignatureExperiences';
import ExperiencesMap from '../components/ExperiencesMap';

export default function ExperiencesPage() {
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
          <h1 className={styles.heroTitle}>Signature Experiences</h1>
          <p className={styles.heroSubtitle}>Immerse yourself in authentic and unique adventures curated by our experts.</p>
        </motion.div>
      </section>

      <SignatureExperiences />
      <ExperiencesMap />
    </main>
  );
}
