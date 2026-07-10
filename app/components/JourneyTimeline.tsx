"use client";
import { motion } from "framer-motion";
import styles from "./JourneyTimeline.module.css";
import { MapPin } from "lucide-react";

export default function JourneyTimeline() {
  const days = [
    { day: "Day 1", title: "Airport Pickup", desc: "Arrive in Colombo and relax." },
    { day: "Day 2", title: "Sigiriya", desc: "Climb the ancient rock fortress." },
    { day: "Day 3", title: "Kandy", desc: "Visit the Temple of the Tooth." },
    { day: "Day 4", title: "Nuwara Eliya", desc: "Explore the Little England." },
    { day: "Day 5", title: "Ella", desc: "Scenic train ride and Nine Arch Bridge." },
    { day: "Day 6", title: "Yala", desc: "Thrilling wildlife safari." },
    { day: "Day 7", title: "Mirissa", desc: "Relax on the beach and whale watching." }
  ];

  return (
    <section className={`section ${styles.timelineSection}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>The Perfect Itinerary</span>
          <h2 className={styles.heading}>Your Journey Timeline</h2>
        </div>

        <div className={styles.timeline}>
          {days.map((item, i) => (
            <motion.div 
              key={i}
              className={`${styles.timelineItem} ${i % 2 === 0 ? styles.left : styles.right}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className={styles.content}>
                <span className={styles.dayBadge}>{item.day}</span>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.desc}>{item.desc}</p>
              </div>
              <div className={styles.dot}></div>
            </motion.div>
          ))}
          <div className={styles.line}></div>
        </div>
      </div>
    </section>
  );
}
