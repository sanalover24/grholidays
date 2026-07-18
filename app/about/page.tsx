"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './about.module.css';
import WhyChooseUs from '../components/WhyChooseUs';
import TrustBar from '../components/TrustBar';
import Process from '../components/Process';
import MeetOurDriver from '../components/MeetOurDriver';

export default function AboutPage() {
  return (
    <main>
      <section className={styles.aboutHero}>
        <div className={styles.heroOverlay}></div>
        <motion.div 
          className={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className={styles.heroTitle}>Our Story</h1>
          <p className={styles.heroSubtitle}>Crafting unforgettable memories in the heart of the Indian Ocean.</p>
        </motion.div>
      </section>

      <MeetOurDriver />

      <section className={styles.storySection}>
        <div className={`container ${styles.storyContainer}`}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className={styles.storyTitle}>Grand Royal Tours</h2>
            <p className={styles.storyText}>
              At Grand Royal Tours, we believe that travel is not just about visiting a destination; it's about experiencing its soul. Born out of a profound love for Sri Lanka, our company was founded with a single mission: to share the unparalleled beauty, rich heritage, and warm hospitality of our island home with the world.
            </p>
            <p className={styles.storyText}>
              What started as a small, passionate team of local experts has blossomed into a premier travel company. We curate bespoke journeys that go beyond the ordinary, offering you exclusive access to hidden gems and authentic experiences that you won't find in any guidebook.
            </p>
          </motion.div>
        </div>
      </section>

      <WhyChooseUs />
      <Process />
      <TrustBar />
    </main>
  );
}
