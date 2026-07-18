"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './HomeTours.module.css';
import { toursData, TourPackage } from '../data/toursData';
import TourCard from './tours/TourCard';

export default function HomeTours() {
  // Extract all active packages from all categories
  const allPackages = Object.values(toursData)
    .flatMap(category => category.packages)
    .filter(pkg => pkg !== undefined);

  if (allPackages.length === 0) return null;

  return (
    <section className={styles.homeTours}>
      <div className="container">
        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.badge}>Discover</span>
            <h2 className={styles.title}>Our Signature Tours</h2>
            <p className={styles.subtitle}>
              Carefully curated journeys designed to showcase the very best of Sri Lanka's heritage, wildlife, and natural beauty.
            </p>
          </motion.div>
        </div>
        
        <div className={styles.grid}>
          {allPackages.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TourCard tour={tour} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
