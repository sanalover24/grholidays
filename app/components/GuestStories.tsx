"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./GuestStories.module.css";

// We have 14 images, split into two rows
const row1 = [1, 2, 3, 4, 5, 6, 7];
const row2 = [8, 9, 10, 11, 12, 13, 14];

const descriptions = [
  "Unforgettable Memories",
  "A Journey Beyond",
  "Authentic Connections",
  "Smiles Across Miles",
  "The Perfect Getaway",
  "Guided by Experts",
  "Moments of Joy"
];

export default function GuestStories() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Our Guests' Stories
        </motion.h2>
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          The heart of Grand Royal Holidays lies in the deep, authentic connections formed between our guests and our professional chauffeurs. Every smile, every shared sunset, and every guided step is a testament to the unforgettable luxury luxury journeys we curate across Sri Lanka.
        </motion.p>
      </div>

      <div className={styles.marqueeContainer}>
        {/* Top Row - Scrolling Left */}
        <div className={styles.marqueeRow}>
          <div className={`${styles.marqueeContent} ${styles.scrollLeft}`}>
            {/* Original Set */}
            {row1.map((num, idx) => (
              <div key={`r1-orig-${num}`} className={styles.imageWrapper}>
                <div className={styles.imageInner}>
                  <Image 
                    src={`/guests/guest-${num}.jpeg`} 
                    alt={`Guest Experience ${num}`} 
                    width={420}
                    height={300}
                    sizes="(max-width: 768px) 280px, (max-width: 1024px) 340px, 420px"
                  />
                  <div className={styles.caption}>{descriptions[idx % descriptions.length]}</div>
                </div>
              </div>
            ))}
            {/* Duplicated Set for seamless infinite loop */}
            {row1.map((num, idx) => (
              <div key={`r1-dup-${num}`} className={styles.imageWrapper}>
                <div className={styles.imageInner}>
                  <Image 
                    src={`/guests/guest-${num}.jpeg`} 
                    alt={`Guest Experience ${num}`} 
                    width={420}
                    height={300}
                    sizes="(max-width: 768px) 280px, (max-width: 1024px) 340px, 420px"
                  />
                  <div className={styles.caption}>{descriptions[idx % descriptions.length]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row - Scrolling Right */}
        <div className={styles.marqueeRow}>
          <div className={`${styles.marqueeContent} ${styles.scrollRight}`}>
            {/* Duplicated Set first for Right scroll starting offset */}
            {row2.map((num, idx) => (
              <div key={`r2-dup-${num}`} className={styles.imageWrapper}>
                <div className={styles.imageInner}>
                  <Image 
                    src={`/guests/guest-${num}.jpeg`} 
                    alt={`Guest Experience ${num}`} 
                    width={420}
                    height={300}
                    sizes="(max-width: 768px) 280px, (max-width: 1024px) 340px, 420px"
                  />
                  <div className={styles.caption}>{descriptions[idx % descriptions.length]}</div>
                </div>
              </div>
            ))}
            {/* Original Set */}
            {row2.map((num, idx) => (
              <div key={`r2-orig-${num}`} className={styles.imageWrapper}>
                <div className={styles.imageInner}>
                  <Image 
                    src={`/guests/guest-${num}.jpeg`} 
                    alt={`Guest Experience ${num}`} 
                    width={420}
                    height={300}
                    sizes="(max-width: 768px) 280px, (max-width: 1024px) 340px, 420px"
                  />
                  <div className={styles.caption}>{descriptions[idx % descriptions.length]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
