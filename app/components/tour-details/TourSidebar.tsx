'use client';

import React from 'react';
import styles from './TourSidebar.module.css';
import { Send, PhoneCall } from 'lucide-react';

export default function TourSidebar() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic
    alert('Thank you for your inquiry. Our team will contact you shortly!');
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.bookingCard}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Inquire Now</h3>
          <p className={styles.cardSubtitle}>Plan your dream vacation with us.</p>
        </div>

        <form className={styles.bookingForm} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>Full Name *</label>
            <input type="text" id="name" required className={styles.input} placeholder="John Doe" />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>Email Address *</label>
            <input type="email" id="email" required className={styles.input} placeholder="john@example.com" />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="date" className={styles.label}>Travel Date</label>
              <input type="date" id="date" className={styles.input} />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="pax" className={styles.label}>Travelers</label>
              <select id="pax" className={styles.input}>
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4+">4+ People</option>
              </select>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message" className={styles.label}>Message / Requirements</label>
            <textarea id="message" rows={4} className={styles.textarea} placeholder="Tell us about your preferences..."></textarea>
          </div>

          <button type="submit" className={styles.submitBtn}>
            <Send className={styles.btnIcon} />
            <span>Send Inquiry</span>
          </button>
        </form>
      </div>

      <div className={styles.contactCard}>
        <div className={styles.contactIconWrapper}>
          <PhoneCall className={styles.contactIcon} />
        </div>
        <div className={styles.contactInfo}>
          <p className={styles.contactText}>Need immediate assistance?</p>
          <a href="tel:+94112306961" className={styles.contactNumber}>+94 11 230 6961</a>
        </div>
      </div>
    </aside>
  );
}
