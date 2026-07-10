'use client';

import React, { useState } from 'react';
import styles from './TourItinerary.module.css';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, BedDouble, Utensils } from 'lucide-react';

export interface DayItinerary {
  day: number;
  title: string;
  description: string;
  location?: string;
  accommodation?: string;
  meals?: string[];
}

interface TourItineraryProps {
  itinerary: DayItinerary[];
}

export default function TourItinerary({ itinerary }: TourItineraryProps) {
  const [expandedDay, setExpandedDay] = useState<number | null>(1); // Default expand first day

  const toggleDay = (day: number) => {
    setExpandedDay(expandedDay === day ? null : day);
  };

  return (
    <section className={styles.itinerarySection}>
      <h2 className={styles.sectionTitle}>Tour Itinerary</h2>
      
      <div className={styles.timeline}>
        {itinerary.map((item) => {
          const isExpanded = expandedDay === item.day;

          return (
            <div key={item.day} className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <div className={styles.markerDot} />
                <div className={styles.markerLine} />
              </div>

              <div className={styles.timelineContent}>
                <button
                  className={`${styles.accordionHeader} ${isExpanded ? styles.expanded : ''}`}
                  onClick={() => toggleDay(item.day)}
                  aria-expanded={isExpanded}
                >
                  <div className={styles.headerLeft}>
                    <span className={styles.dayLabel}>Day {item.day}</span>
                    <h3 className={styles.dayTitle}>{item.title}</h3>
                  </div>
                  <ChevronDown className={`${styles.chevron} ${isExpanded ? styles.chevronRotated : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className={styles.accordionContentWrapper}
                    >
                      <div className={styles.accordionContent}>
                        <p className={styles.description}>{item.description}</p>
                        
                        <div className={styles.metaInfo}>
                          {item.location && (
                            <div className={styles.metaItem}>
                              <MapPin className={styles.metaIcon} />
                              <span><strong>Location:</strong> {item.location}</span>
                            </div>
                          )}
                          {item.accommodation && (
                            <div className={styles.metaItem}>
                              <BedDouble className={styles.metaIcon} />
                              <span><strong>Accommodation:</strong> {item.accommodation}</span>
                            </div>
                          )}
                          {item.meals && item.meals.length > 0 && (
                            <div className={styles.metaItem}>
                              <Utensils className={styles.metaIcon} />
                              <span><strong>Meals:</strong> {item.meals.join(', ')}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
