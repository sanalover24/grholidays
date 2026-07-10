import React from 'react';
import styles from './TourOverview.module.css';
import { CheckCircle2 } from 'lucide-react';

interface TourOverviewProps {
  overviewText: string;
  highlights: string[];
}

export default function TourOverview({ overviewText, highlights }: TourOverviewProps) {
  return (
    <section className={styles.overviewSection}>
      <h2 className={styles.sectionTitle}>Tour Overview</h2>
      
      <div className={styles.overviewContent}>
        <p className={styles.overviewText}>{overviewText}</p>
      </div>

      <div className={styles.highlightsContainer}>
        <h3 className={styles.highlightsTitle}>Tour Highlights</h3>
        <ul className={styles.highlightsList}>
          {highlights.map((highlight, index) => (
            <li key={index} className={styles.highlightItem}>
              <CheckCircle2 className={styles.checkIcon} />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
