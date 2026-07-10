"use client";
import styles from "./ExperiencesMap.module.css";
import { MapPin } from "lucide-react";

export default function ExperiencesMap() {
  return (
    <section className={`section ${styles.mapSection}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Geography</span>
          <h2 className={styles.heading}>Interactive Experiences Map</h2>
        </div>
        
        <div className={styles.mapContainer}>
          <div className={styles.mapMockup}>
            <div className={styles.pin} style={{ top: '30%', left: '40%' }}>
              <div className={styles.pinIcon}><MapPin size={20} /></div>
              <span className={styles.pinLabel}>Culture (Sigiriya)</span>
            </div>
            <div className={styles.pin} style={{ top: '60%', left: '50%' }}>
              <div className={styles.pinIcon}><MapPin size={20} /></div>
              <span className={styles.pinLabel}>Tea (Nuwara Eliya)</span>
            </div>
            <div className={styles.pin} style={{ top: '80%', left: '60%' }}>
              <div className={styles.pinIcon}><MapPin size={20} /></div>
              <span className={styles.pinLabel}>Safari (Yala)</span>
            </div>
            <div className={styles.pin} style={{ top: '90%', left: '30%' }}>
              <div className={styles.pinIcon}><MapPin size={20} /></div>
              <span className={styles.pinLabel}>Beach (Mirissa)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
