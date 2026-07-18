"use client";
import { motion } from "framer-motion";
import styles from "./SignatureExperiences.module.css";
import { ArrowRight } from "lucide-react";

export default function SignatureExperiences() {
  const experiences = [
    { title: "Luxury Honeymoon", image: "/happy_couple.png" },
    { title: "Wildlife Safari", image: "/luxury_safari.png" },
    { title: "Tea Plantations", image: "/tea_estate.png" },
    { title: "Scenic Train Rides", image: "/train_journey.png" },
    { title: "Cultural Heritage", image: "/culture_temple.png" },
    { title: "Authentic Cuisine", image: "/sri_lankan_food.png" }
  ];

  return (
    <section className={`section ${styles.experiences} bg-dark`}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Signature Experiences</h2>
          <button className={`btn btn-outline ${styles.viewAllBtn}`} style={{ color: '#C9A14A', borderColor: '#C9A14A' }}>
            View All <ArrowRight size={16} style={{ marginLeft: '8px' }} />
          </button>
        </div>

        <div className={styles.grid}>
          {experiences.map((exp, i) => (
            <motion.div 
              key={i}
              className={styles.card}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <img src={exp.image} alt={exp.title} className={styles.image} />
              <div className={styles.cardContent}>
                <h3>{exp.title}</h3>
                <div className={styles.exploreLine}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

