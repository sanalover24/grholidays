"use client";
import React from 'react';
import { motion } from 'framer-motion';
import styles from './MeetOurDriver.module.css';

export default function MeetOurDriver() {
  return (
    <section className={styles.driverSection}>
      <div className={`container ${styles.container}`}>
        
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="/driver.png" 
            alt="Our Professional Chauffeur Guide" 
            className={styles.driverImage} 
          />
          <div className={styles.caption}>
            <h3>Mohamed Fasran</h3>
            <p>Professional Chauffeur Guide</p>
          </div>
        </motion.div>

        <motion.div 
          className={styles.contentWrapper}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className={styles.badge}>Our Team</span>
          <h2 className={styles.title}>Meet Mohamed Fasran</h2>
          <p className={styles.description}>
            A great journey is shaped by the people who guide you. Mohamed Fasran is our highly experienced, English-speaking chauffeur guide. He is more than just a driver; he is a passionate storyteller, a local expert, and your personal ambassador to the beautiful island of Sri Lanka.
          </p>
          <p className={styles.description}>
            With years of experience navigating the scenic routes of the country, Fasran ensures your safety and comfort while sharing hidden gems, cultural insights, and authentic local experiences that you won't find in any guidebook.
          </p>
          
          <div className={styles.quote}>
            "We don't just drive you to your destination, we connect you with the heart and soul of Sri Lanka."
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
