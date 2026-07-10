'use client';

import React from 'react';
import styles from './TourGrid.module.css';
import TourCard from './TourCard';
import { TourPackage } from '../../data/toursData';
import { motion } from 'framer-motion';

interface TourGridProps {
  tours: TourPackage[];
}

export default function TourGrid({ tours }: TourGridProps) {
  if (!tours || tours.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>New tours are being curated for this category. Check back soon!</p>
      </div>
    );
  }

  return (
    <section className={styles.gridSection}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Available Journeys</h2>
          <p className={styles.subtitle}>Select a tour package to view detailed itineraries and inclusions.</p>
        </div>
        
        <div className={styles.grid}>
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <TourCard tour={tour} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
