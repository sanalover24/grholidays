"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import styles from "./contact.module.css";

const contactDetails = [
  {
    icon: <MapPin size={24} />,
    title: "Our Location",
    description: "Colombo, Sri Lanka", // Placeholder
  },
  {
    icon: <Phone size={24} />,
    title: "Phone Number",
    description: "+94 77 814 1299", // Placeholder
  },
  {
    icon: <Mail size={24} />,
    title: "Email Address",
    description: "grandroyalholiday@gmail.com", // Placeholder
  },
];

export default function ContactInfo() {
  return (
    <div className={styles.infoContainer}>
      {contactDetails.map((detail, index) => (
        <motion.div
          key={detail.title}
          className={styles.infoCard}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <div className={styles.iconWrapper}>{detail.icon}</div>
          <div className={styles.infoContent}>
            <h3>{detail.title}</h3>
            <p>{detail.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
