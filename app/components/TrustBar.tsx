"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./TrustBar.module.css";
import { ShieldCheck, Car, Users, Clock, Award } from "lucide-react";

export default function TrustBar() {
  const [years, setYears] = useState(0);
  const [happyTravelers, setHappyTravelers] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setYears(prev => prev < 15 ? prev + 1 : 15);
      setHappyTravelers(prev => prev < 5000 ? prev + 100 : 5000);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: <Car />, title: "Airport Pickup" },
    { icon: <Award />, title: "Licensed Guides" },
    { icon: <Users />, title: "Private Tours" },
    { icon: <Clock />, title: "24/7 Support" },
    { icon: <ShieldCheck />, title: "Secure Booking" }
  ];

  return (
    <section className={styles.trustBar}>
      <div className={`container ${styles.container}`}>
        <div className={styles.features}>
          {features.map((item, i) => (
            <motion.div 
              key={i} 
              className={styles.featureItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={styles.icon}>{item.icon}</div>
              <span>{item.title}</span>
            </motion.div>
          ))}
        </div>
        
        <div className={styles.counters}>
          <div className={styles.counterItem}>
            <h3>{years}+</h3>
            <span>Years Experience</span>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.counterItem}>
            <h3>{happyTravelers}+</h3>
            <span>Happy Travelers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
