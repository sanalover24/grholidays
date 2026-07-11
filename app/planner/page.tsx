"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './planner.module.css';

export default function PlannerPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    arrival: '',
    departure: '',
    guests: '2 Adults',
    interests: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Grand Royal Tours! I'd like to plan a trip.\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Destination:* ${formData.destination}\n*Dates:* ${formData.arrival} to ${formData.departure}\n*Guests:* ${formData.guests}\n*Interests:* ${formData.interests}\n*Message:* ${formData.message}`;
    const encodedMessage = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/94740938060?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <main>
      <section className={styles.plannerHero}>
        <div className={styles.heroOverlay}></div>
        <motion.div 
          className={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className={styles.heroTitle}>Design Your Dream Journey</h1>
          <p className={styles.heroSubtitle}>Tell us what you're looking for, and our experts will craft the perfect Sri Lankan itinerary for you.</p>
        </motion.div>
      </section>

      <section className={styles.plannerSection}>
        <div className="container">
          <motion.form 
            className={styles.plannerForm}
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
                <label>Preferred Destination(s)</label>
                <select name="destination" value={formData.destination} onChange={handleChange}>
                  <option value="" disabled>Select a destination</option>
                  <option value="Colombo">Colombo</option>
                  <option value="Kandy">Kandy</option>
                  <option value="Galle">Galle</option>
                  <option value="Ella">Ella</option>
                  <option value="Nuwara Eliya">Nuwara Eliya</option>
                  <option value="Sigiriya">Sigiriya</option>
                  <option value="Yala">Yala</option>
                  <option value="Multiple Cities">Multiple Cities / Full Tour</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Arrival Date</label>
                <input type="date" name="arrival" required value={formData.arrival} onChange={handleChange} />
              </div>
              <div className={styles.formGroup}>
                <label>Departure Date</label>
                <input type="date" name="departure" required value={formData.departure} onChange={handleChange} />
              </div>

              <div className={styles.formGroup}>
                <label>Number of Guests</label>
                <select name="guests" value={formData.guests} onChange={handleChange}>
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>Family (2 Adults, 2 Children)</option>
                  <option>Small Group (4-8)</option>
                  <option>Large Group (8+)</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Primary Interests</label>
                <select name="interests" value={formData.interests} onChange={handleChange}>
                  <option value="" disabled>Select an interest</option>
                  <option value="Beaches & Relaxation">Beaches & Relaxation</option>
                  <option value="Culture & Heritage">Culture & Heritage</option>
                  <option value="Wildlife & Nature">Wildlife & Nature</option>
                  <option value="Adventure & Sports">Adventure & Sports</option>
                  <option value="Wellness & Ayurveda">Wellness & Ayurveda</option>
                  <option value="Mixed Experience">Mixed Experience</option>
                </select>
              </div>

              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label>Additional Information</label>
                <textarea 
                  name="message" 
                  rows={4} 
                  placeholder="Tell us any specific requirements, celebrations, or questions you have..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className={styles.fullWidth}>
                <button type="submit" className={styles.submitBtn}>Submit Request</button>
              </div>
            </div>
          </motion.form>
        </div>
      </section>
    </main>
  );
}
