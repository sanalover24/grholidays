"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './booking.module.css';

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tourName: '',
    arrival: '',
    guests: '2 Adults',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Grand Royal Tours! I'd like to book a tour.\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Tour:* ${formData.tourName}\n*Date:* ${formData.arrival}\n*Guests:* ${formData.guests}\n*Message:* ${formData.message}`;
    const encodedMessage = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/94778141299?text=${encodedMessage}`;
    window.location.href = whatsappUrl;
  };

  return (
    <main>
      <section className={styles.bookingHero}>
        <div className={styles.heroOverlay}></div>
        <motion.div 
          className={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className={styles.heroTitle}>Book Your Journey</h1>
          <p className={styles.heroSubtitle}>Secure your place on one of our exclusive luxury tours.</p>
        </motion.div>
      </section>

      <section className={styles.bookingSection}>
        <div className="container">
          <motion.form 
            className={styles.bookingForm}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input type="text" name="name" required placeholder="John Doe" value={formData.name} onChange={handleChange} />
              </div>
              <div className={styles.formGroup}>
                <label>Email Address</label>
                <input type="email" name="email" required placeholder="john@example.com" value={formData.email} onChange={handleChange} />
              </div>
              
              <div className={styles.formGroup}>
                <label>WhatsApp / Phone Number</label>
                <input type="tel" name="phone" required placeholder="+1 234 567 890" value={formData.phone} onChange={handleChange} />
              </div>
              <div className={styles.formGroup}>
                <label>Which Tour are you booking?</label>
                <select name="tourName" value={formData.tourName} onChange={handleChange}>
                  <option value="" disabled>Select a tour</option>
                  <option value="Chalo Colombo, Haalo Sri Lanka">Chalo Colombo, Haalo Sri Lanka</option>
                  <option value="Beach Tours">Beach Tours</option>
                  <option value="Cultural Tours">Cultural Tours</option>
                  <option value="Adventure Tours">Adventure Tours</option>
                  <option value="Wildlife Tours">Wildlife Tours</option>
                  <option value="Ayurvedic Tours">Ayurvedic Tours</option>
                  <option value="Hill Country Tours">Hill Country Tours</option>
                  <option value="Honeymoon Tours">Honeymoon Tours</option>
                  <option value="Family Tours">Family Tours</option>
                  <option value="Golf Tours">Golf Tours</option>
                  <option value="Ramayana Tours">Ramayana Tours</option>
                  <option value="Custom / Other">Custom / Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Preferred Date</label>
                <input type="date" name="arrival" required value={formData.arrival} onChange={handleChange} />
              </div>
              <div className={styles.formGroup}>
                <label>Number of Guests</label>
                <select name="guests" value={formData.guests} onChange={handleChange}>
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>Family</option>
                  <option>Small Group</option>
                  <option>Large Group</option>
                </select>
              </div>

              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label>Special Requests</label>
                <textarea 
                  name="message" 
                  rows={4} 
                  placeholder="Dietary requirements, special occasions, or anything else we should know..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className={styles.fullWidth}>
                <button type="submit" className={styles.submitBtn}>Complete Booking Request</button>
              </div>
            </div>
          </motion.form>
        </div>
      </section>
    </main>
  );
}
