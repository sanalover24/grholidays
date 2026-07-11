"use client";
import { motion } from "framer-motion";
import styles from "./HeroSection.module.css";
import React from 'react';
import Link from "next/link";
import { Star } from "lucide-react";

export default function HeroSection() {
  const [destination, setDestination] = React.useState('');
  const [arrival, setArrival] = React.useState('');
  const [departure, setDeparture] = React.useState('');
  const [guests, setGuests] = React.useState('2 Adults');

  const handleStartPlanning = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Grand Royal Tours! I'd like to start planning a trip.\n\n*Destination:* ${destination || 'Not decided'}\n*Arrival:* ${arrival || 'Not decided'}\n*Departure:* ${departure || 'Not decided'}\n*Guests:* ${guests}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/94740938060?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className={styles.hero}>
      <div className={styles.videoWrapper}>
        <img
          src="/hero_beach.png"
          alt="Beautiful Sri Lankan Beach"
          className={styles.video}
        />
        <div className={styles.overlay}></div>
      </div>

      <div className={`container ${styles.contentContainer}`}>
        <motion.div 
          className={styles.leftContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className={styles.subText}>Luxury Travel Company</span>
          <h1 className={styles.mainHeading}>Explore The Soul of Sri Lanka</h1>
          <p className={styles.description}>
            Luxury journeys crafted for unforgettable memories.
          </p>
          <div className={styles.actions}>
            <Link href="/planner" className="btn btn-primary">Plan My Trip</Link>
            <Link href="/tours" className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>Explore Tours</Link>
          </div>
        </motion.div>

        <motion.div 
          className={styles.rightContent}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <form className={`glass ${styles.bookingCard}`} onSubmit={handleStartPlanning}>
            <h3 style={{ textAlign: 'left' }}>Start Planning</h3>
            <div className={styles.formGroup} style={{ textAlign: 'left' }}>
              <label>Destination</label>
              <select 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              >
                <option value="" disabled>Select a destination</option>
                <option value="Colombo">Colombo</option>
                <option value="Kandy">Kandy</option>
                <option value="Galle">Galle</option>
                <option value="Ella">Ella</option>
                <option value="Nuwara Eliya">Nuwara Eliya</option>
                <option value="Sigiriya">Sigiriya</option>
                <option value="Yala">Yala</option>
                <option value="Mirissa">Mirissa</option>
                <option value="Bentota">Bentota</option>
                <option value="Anuradhapura">Anuradhapura</option>
                <option value="Polonnaruwa">Polonnaruwa</option>
                <option value="Trincomalee">Trincomalee</option>
                <option value="Arugam Bay">Arugam Bay</option>
                <option value="Jaffna">Jaffna</option>
              </select>
            </div>
            <div className={styles.formRow} style={{ textAlign: 'left' }}>
              <div className={styles.formGroup}>
                <label>Arrival</label>
                <input 
                  type="date" 
                  value={arrival}
                  onChange={(e) => setArrival(e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Departure</label>
                <input 
                  type="date" 
                  value={departure}
                  onChange={(e) => setDeparture(e.target.value)}
                />
              </div>
            </div>
            <div className={styles.formGroup} style={{ textAlign: 'left' }}>
              <label>Guests</label>
              <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                <option>2 Adults</option>
                <option>Family</option>
                <option>Group</option>
              </select>
            </div>
            <button type="submit" className={`btn btn-secondary ${styles.submitBtn}`}>Start Planning</button>
          </form>

          <div className={styles.reviewBadge}>
            <div className={styles.stars}>
              <Star fill="#C9A14A" color="#C9A14A" size={16} />
              <Star fill="#C9A14A" color="#C9A14A" size={16} />
              <Star fill="#C9A14A" color="#C9A14A" size={16} />
              <Star fill="#C9A14A" color="#C9A14A" size={16} />
              <Star fill="#C9A14A" color="#C9A14A" size={16} />
            </div>
            <span className={styles.ratingText}>Rated Excellent</span>
            <span className={styles.reviewSub}>Thousands of happy travelers.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
