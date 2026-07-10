"use client";
import { motion } from "framer-motion";
import styles from "./LuxuryHotels.module.css";
import { Star, MapPin } from "lucide-react";
import { useState } from "react";

export default function LuxuryHotels() {
  const hotels = [
    { name: "Shangri-La", location: "Colombo", image: "/luxury_safari.png", level: "Ultra Luxury" },
    { name: "Heritance Kandalama", location: "Dambulla", image: "/luxury_hotel.png", level: "Eco Luxury" },
    { name: "Cape Weligama", location: "Weligama", image: "/train_journey.png", level: "Boutique Luxury" },
    { name: "Anantara Peace Haven", location: "Tangalle", image: "/luxury_van.png", level: "Beach Resort" }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={`section ${styles.hotelsSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Premium Stays</span>
          <h2 className={styles.heading}>World Class Luxury Hotels</h2>
          <p className={styles.description}>We partner with the finest hotels and resorts to ensure your stay is nothing short of spectacular.</p>
          
          <div className={styles.controls}>
            {hotels.map((_, i) => (
              <button 
                key={i} 
                className={`${styles.dot} ${activeIndex === i ? styles.activeDot : ""}`}
                onClick={() => setActiveIndex(i)}
              ></button>
            ))}
          </div>
        </div>

        <div className={styles.slider}>
          <div className={styles.slideWrapper} style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {hotels.map((hotel, i) => (
              <div key={i} className={styles.slide}>
                <div className={styles.imageContainer}>
                  <img src={hotel.image} alt={hotel.name} className={styles.image} />
                  <div className={styles.hotelInfo}>
                    <div className={styles.stars}>
                      <Star fill="#C9A14A" color="#C9A14A" size={16} />
                      <Star fill="#C9A14A" color="#C9A14A" size={16} />
                      <Star fill="#C9A14A" color="#C9A14A" size={16} />
                      <Star fill="#C9A14A" color="#C9A14A" size={16} />
                      <Star fill="#C9A14A" color="#C9A14A" size={16} />
                    </div>
                    <h3>{hotel.name}</h3>
                    <div className={styles.meta}>
                      <span><MapPin size={14}/> {hotel.location}</span>
                      <span className={styles.level}>{hotel.level}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

