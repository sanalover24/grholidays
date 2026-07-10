"use client";
import { useState } from "react";
import styles from "./FAQ.module.css";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "What is the best time to visit Sri Lanka?", a: "Sri Lanka is a year-round destination. The best time for the west and south coasts is from December to March, while the east coast is best from April to September." },
    { q: "Do I need a visa to enter Sri Lanka?", a: "Yes, most nationalities need an ETA (Electronic Travel Authorization) which can be easily applied for online before arrival." },
    { q: "Are your luxury tours fully customizable?", a: "Absolutely. All our itineraries are tailor-made. We work with you to craft a journey that perfectly aligns with your interests, pace, and budget." },
    { q: "What type of vehicles do you provide?", a: "We provide modern, air-conditioned luxury vehicles including SUVs, premium sedans, and luxury vans, all driven by experienced English-speaking chauffeurs." },
    { q: "Is Sri Lanka safe for tourists?", a: "Yes, Sri Lanka is very safe for tourists. The locals are known for their incredible hospitality and friendliness towards visitors." }
  ];

  return (
    <section className={`section ${styles.faqSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Answers</span>
          <h2 className={styles.heading}>Frequently Asked Questions</h2>
        </div>

        <div className={styles.accordion}>
          {faqs.map((faq, i) => (
            <div key={i} className={`${styles.faqItem} ${openIndex === i ? styles.open : ""}`}>
              <button 
                className={styles.questionBtn} 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {faq.q}
                <ChevronDown className={styles.icon} />
              </button>
              <div className={styles.answer}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
