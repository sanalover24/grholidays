'use client';

import React from 'react';
import styles from './TourHero.module.css';
import { motion } from 'framer-motion';
import { MapPin, Clock, Users } from 'lucide-react';

interface TourHeroProps {
  title: string;
  imageSrc: string;
  duration: string;
  location: string;
  groupSize?: string;
}

export default function TourHero({ title, imageSrc, duration, location, groupSize = 'Flexible' }: TourHeroProps) {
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
          <span>Home</span> &gt; <span>Sri Lanka Tours</span> &gt; <span className={styles.activeCrumb}>{title}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={styles.heroContent}
        >
          <h1 className={styles.title}>{title}</h1>

          <div className={styles.quickFacts}>
            <div className={styles.fact}>
              <Clock className={styles.factIcon} />
              <span>{duration}</span>
            </div>
            <div className={styles.factDivider} />
            <div className={styles.fact}>
              <MapPin className={styles.factIcon} />
              <span>{location}</span>
            </div>
            <div className={styles.factDivider} />
            <div className={styles.fact}>
              <Users className={styles.factIcon} />
              <span>{groupSize}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
