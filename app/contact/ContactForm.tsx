"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import styles from "./contact.module.css";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate an API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <motion.div 
      className={styles.formContainer}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className={styles.formHeader}>
        <h2>Get in Touch</h2>
        <p>Send us a message and we'll get back to you as soon as possible.</p>
      </div>

      {isSuccess ? (
        <motion.div 
          className={styles.successMessage}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <CheckCircle size={48} />
          <h3>Message Sent!</h3>
          <p>Thank you for reaching out. We will contact you shortly.</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>Full Name</label>
            <input 
              type="text" 
              id="name" 
              className={styles.input} 
              placeholder="John Doe" 
              required 
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>Email Address</label>
            <input 
              type="email" 
              id="email" 
              className={styles.input} 
              placeholder="john@example.com" 
              required 
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="subject" className={styles.label}>Subject</label>
            <input 
              type="text" 
              id="subject" 
              className={styles.input} 
              placeholder="Tour Inquiry" 
              required 
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message" className={styles.label}>Your Message</label>
            <textarea 
              id="message" 
              className={styles.textarea} 
              placeholder="Tell us about your holiday plans..." 
              required 
            />
          </div>

          <button 
            type="submit" 
            className={styles.submitBtn}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
            {!isSubmitting && <Send size={18} />}
          </button>
        </form>
      )}
    </motion.div>
  );
}
