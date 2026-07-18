"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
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

const reviews = [
  { text: "Absolutely incredible experience. The driver was so knowledgeable and kind!", author: "Sarah M." },
  { text: "Grand Royal Holidays planned the perfect honeymoon for us. Highly recommended.", author: "David L." },
  { text: "Safe, luxurious, and completely stress-free. We will definitely be back!", author: "Emma W." },
  { text: "The best tour company in Sri Lanka. Our guide made every day special.", author: "Michael T." }
];

export default function GuestStories() {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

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

        {/* Middle Social Proof Bar */}
        <div className={styles.middleBar}>
          <div className={styles.middleContent}>
            
            <div className={styles.badge}>
              <div className={styles.badgeIconReal}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="28px" height="28px">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
              </div>
              <div className={styles.badgeText}>
                <span className={styles.badgeTitle}>Google Reviews</span>
                <span className={styles.badgeRating}>5.0 <Star size={12} fill="currentColor"/></span>
              </div>
            </div>

            <div className={styles.reviewSliderWrapper}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className={styles.reviewSlide}
                >
                  <div className={styles.reviewStars}>
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="var(--color-secondary)" color="var(--color-secondary)" />)}
                  </div>
                  <p className={styles.reviewText}>"{reviews[currentReview].text}"</p>
                  <p className={styles.reviewAuthor}>- {reviews[currentReview].author}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className={styles.badge}>
              <div className={styles.badgeIconReal}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="32px" height="32px">
                  <path fill="#34E0A1" d="M512 256c0 141.4-114.6 256-256 256S0 397.4 0 256 114.6 0 256 0s256 114.6 256 256z"/>
                  <path fill="#000" d="M380.1 192.5c-37.1 0-67.2 30-67.2 67.2s30 67.2 67.2 67.2 67.2-30 67.2-67.2-30-67.2-67.2-67.2zm-247.9 0c-37.1 0-67.2 30-67.2 67.2s30 67.2 67.2 67.2 67.2-30 67.2-67.2-30-67.2-67.2-67.2zm122.9-20.9c25.4 0 46-20.6 46-46s-20.6-46-46-46-46 20.6-46 46 20.6 46 46 46zm142.1 63.6c-13.2 0-23.9 10.7-23.9 23.9s10.7 23.9 23.9 23.9 23.9-10.7 23.9-23.9-10.7-23.9-23.9-23.9zm-284.1 0c-13.2 0-23.9 10.7-23.9 23.9s10.7 23.9 23.9 23.9 23.9-10.7 23.9-23.9-10.7-23.9-23.9-23.9z"/>
                  <path fill="#000" d="M255.8 243.6c-6.8 0-12.4 5.5-12.4 12.4v18.7c-31.5 14.5-66.6 14.5-98.1 0v-18.7c0-6.8-4-13-10-15.8-1.5-.7-3.2-1.1-5-1.1-6.8 0-12.4 5.5-12.4 12.4v18.9C117 335.7 175 391 255.8 391s138.8-55.3 138.8-120.6V251.5c0-6.8-5.5-12.4-12.4-12.4-1.8 0-3.5.4-5 1.1-6 2.8-10 9-10 15.8v18.7c-31.5 14.5-66.6 14.5-98.1 0v-18.7c0-6.8-5.5-12.4-12.4-12.4z"/>
                </svg>
              </div>
              <div className={styles.badgeText}>
                <span className={styles.badgeTitle}>TripAdvisor</span>
                <span className={styles.badgeRating}>5.0 <Star size={12} fill="currentColor"/></span>
              </div>
            </div>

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
