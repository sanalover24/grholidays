"use client";
import { motion } from "framer-motion";
import styles from "./WhySriLanka.module.css";
import { Check } from "lucide-react";

export default function WhySriLanka() {
  const reasons = [
    "Diverse Wildlife & Safaris",
    "Rich Culture & Heritage",
    "8 UNESCO World Heritage Sites",
    "Pristine Golden Beaches",
    "World-Famous Ceylon Tea",
    "Breathtaking Mountain Landscapes",
    "Thrilling Adventure Sports",
    "World-Class Luxury Hotels",
    "Exquisite Local Cuisine",
    "Warm & Friendly People"
  ];

  return (
    <section className={`section ${styles.whySection}`}>
      <div className={`container ${styles.container}`}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.subtitle}>The Wonder of Asia</span>
          <h2 className={styles.heading}>Why Visit Sri Lanka?</h2>
          <p className={styles.description}>
            A teardrop-shaped island in the Indian Ocean, Sri Lanka is a paradise that offers an unparalleled diversity of experiences within a compact area.
          </p>
          
          <ul className={styles.list}>
            {reasons.map((reason, i) => (
              <li key={i}><Check size={18} color="#C9A14A" /> {reason}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          className={styles.imageGrid}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img src="/culture_temple.png" alt="Sri Lanka Culture" className={styles.img1} />
          <img src="/tea_estate.png" alt="Sri Lanka Tea" className={styles.img2} />
          <img src="/luxury_safari.png" alt="Sri Lanka Safari" className={styles.img3} />
        </motion.div>
      </div>
    </section>
  );
}
