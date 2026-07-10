"use client";
import { motion } from "framer-motion";
import styles from "./Destinations.module.css";
import { Sun, CloudRain, Clock, Calendar } from "lucide-react";

export default function Destinations() {
  const destinations = [
    { name: "Sigiriya", image: "/galle_fort.png", temp: "28°C", season: "Jan - Apr", duration: "2 Days" },
    { name: "Kandy", image: "/galle_fort.png", temp: "24°C", season: "Dec - Apr", duration: "2 Days" },
    { name: "Ella", image: "/sri_lankan_food.png", temp: "20°C", season: "Jan - May", duration: "3 Days" },
    { name: "Yala", image: "/hero_beach.png", temp: "30°C", season: "Feb - Jul", duration: "2 Days" },
    { name: "Mirissa", image: "/happy_couple.png", temp: "31°C", season: "Nov - Apr", duration: "3 Days" },
    { name: "Galle", image: "/tea_estate.png", temp: "29°C", season: "Dec - Apr", duration: "2 Days" },
    { name: "Nuwara Eliya", image: "/luxury_van.png", temp: "16°C", season: "Feb - May", duration: "2 Days" },
    { name: "Bentota", image: "/culture_temple.png", temp: "30°C", season: "Oct - Apr", duration: "3 Days" },
    { name: "Colombo", image: "/luxury_safari.png", temp: "31°C", season: "Dec - Mar", duration: "1 Day" },
    { name: "Trincomalee", image: "/galle_fort.png", temp: "33°C", season: "May - Oct", duration: "3 Days" },
    { name: "Jaffna", image: "/luxury_hotel.png", temp: "32°C", season: "Feb - Sep", duration: "2 Days" },
    { name: "Arugam Bay", image: "/galle_fort.png", temp: "31°C", season: "May - Sep", duration: "4 Days" }
  ];

  return (
    <section className={`section ${styles.destinations}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Explore</span>
          <h2 className={styles.heading}>Iconic Destinations</h2>
          <p className={styles.description}>Discover the most breathtaking locations across our beautiful island.</p>
        </div>

        <div className={styles.grid}>
          {destinations.map((dest, i) => (
            <motion.div 
              key={i}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.6 }}
            >
              <div className={styles.imageWrapper}>
                <img src={dest.image} alt={dest.name} className={styles.image} />
                <div className={styles.overlay}></div>
                <h3 className={styles.cardTitle}>{dest.name}</h3>
                
                <div className={styles.cardDetails}>
                  <div className={styles.detailItem}><Sun size={14} /> {dest.temp}</div>
                  <div className={styles.detailItem}><Calendar size={14} /> {dest.season}</div>
                  <div className={styles.detailItem}><Clock size={14} /> {dest.duration}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

