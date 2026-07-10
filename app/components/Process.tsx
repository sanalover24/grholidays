"use client";
import { motion } from "framer-motion";
import styles from "./Process.module.css";
import { MessageSquareText, FileText, CheckCircle, PlaneLanding, Heart, Image as ImageIcon } from "lucide-react";

export default function Process() {
  const steps = [
    { icon: <MessageSquareText />, title: "Tell Us Your Dream", desc: "Share your travel ideas and preferences." },
    { icon: <FileText />, title: "Receive Itinerary", desc: "Get a custom tailored luxury plan." },
    { icon: <CheckCircle />, title: "Confirm", desc: "Review and finalize your booking." },
    { icon: <PlaneLanding />, title: "Arrive", desc: "We welcome you at the airport." },
    { icon: <Heart />, title: "Enjoy Sri Lanka", desc: "Experience the ultimate luxury journey." },
    { icon: <ImageIcon />, title: "Leave With Memories", desc: "Return home with unforgettable moments." }
  ];

  return (
    <section className={`section ${styles.processSection} bg-dark`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>How It Works</span>
          <h2 className={styles.heading}>Seamless Planning Process</h2>
        </div>

        <div className={styles.grid}>
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              className={styles.stepCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className={styles.stepNumber}>0{i + 1}</div>
              <div className={styles.iconWrapper}>{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              {i < steps.length - 1 && <div className={styles.connector}></div>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
