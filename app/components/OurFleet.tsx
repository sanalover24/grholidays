"use client";
import { motion } from "framer-motion";
import styles from "./OurFleet.module.css";
import { Wifi, Wind, Users } from "lucide-react";

export default function OurFleet() {
  const fleet = [
    { type: "Luxury SUV", name: "Toyota Land Cruiser", capacity: "4 Passengers", image: "/sri_lankan_food.png" },
    { type: "Premium Sedan", name: "Mercedes S-Class", capacity: "3 Passengers", image: "/sri_lankan_food.png" },
    { type: "Luxury Van", name: "Mercedes Sprinter", capacity: "8 Passengers", image: "/train_journey.png" }
  ];

  return (
    <section className={`section ${styles.fleetSection} bg-dark`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Transport</span>
          <h2 className={styles.heading}>Our Luxury Fleet</h2>
          <p className={styles.description}>Travel in ultimate comfort with our modern fleet of luxury vehicles and professional chauffeurs.</p>
        </div>

        <div className={styles.grid}>
          {fleet.map((vehicle, i) => (
            <motion.div 
              key={i}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className={styles.imageWrapper}>
                <img src={vehicle.image} alt={vehicle.name} className={styles.image} />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.type}>{vehicle.type}</span>
                <h3>{vehicle.name}</h3>
                
                <div className={styles.features}>
                  <div className={styles.feature}><Users size={16}/> {vehicle.capacity}</div>
                  <div className={styles.feature}><Wifi size={16}/> WiFi</div>
                  <div className={styles.feature}><Wind size={16}/> A/C</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

