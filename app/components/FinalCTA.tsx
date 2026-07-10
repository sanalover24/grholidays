"use client";
import styles from "./FinalCTA.module.css";
import { MessageCircle } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className={`section ${styles.ctaSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <h2>Ready For Your Next Journey?</h2>
          <p>Plan your unforgettable Sri Lankan adventure with Grand Royal Holidays.</p>
          <div className={styles.actions}>
            <button className="btn btn-secondary">Start Planning</button>
            <button className={`btn btn-outline ${styles.whatsappBtn}`}>
              <MessageCircle size={20} style={{ marginRight: '8px' }}/> WhatsApp Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
