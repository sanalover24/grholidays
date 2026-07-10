"use client";
import { motion } from "framer-motion";
import styles from "./WhyChooseUs.module.css";
import { Compass, Car, Map, Phone, Star, CalendarDays, FileText, PlaneLanding } from "lucide-react";

export default function WhyChooseUs() {
  const cards = [
    { icon: <Compass />, title: "Tailor Made Tours" },
    { icon: <Car />, title: "Luxury Vehicles" },
    { icon: <Map />, title: "Expert Local Guides" },
    { icon: <Phone />, title: "24/7 Concierge" },
    { icon: <Star />, title: "Best Hotels" },
    { icon: <CalendarDays />, title: "Flexible Itineraries" },
    { icon: <FileText />, title: "Visa Assistance" },
    { icon: <PlaneLanding />, title: "Airport Meet & Greet" }
  ];

  return (
    <section className={`section ${styles.whyChooseUs}`}>
      <div className={`container ${styles.container}`}>
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Using a placeholder for now. Should be replaced with actual Sri Lanka imagery */}
          <img 
            src="/hero_beach.png" 
            alt="Luxury Sri Lanka Tour" 
            className={styles.image}
          />
        </motion.div>

        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className={styles.subtitle}>Our Promise</span>
          <h2 className={styles.heading}>Why Travelers Choose Grand Royal Holidays</h2>
          <p className={styles.description}>
            We don't just plan trips; we craft unforgettable journeys tailored to your every desire. 
            Experience Sri Lanka with unmatched luxury, expert guidance, and seamless perfection.
          </p>
          
          <div className={styles.grid}>
            {cards.map((card, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.cardIcon}>{card.icon}</div>
                <span className={styles.cardTitle}>{card.title}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

