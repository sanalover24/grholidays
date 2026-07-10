"use client";
import { motion } from "framer-motion";
import styles from "./CustomerStories.module.css";
import { Star, MapPin } from "lucide-react";

export default function CustomerStories() {
  const stories = [
    {
      name: "Sarah & John",
      country: "United Kingdom",
      image: "/hero_beach.png",
      trip: "Luxury Honeymoon",
      review: "Grand Royal Holidays planned the most incredible honeymoon. From the private helicopter ride to the eco-lodges, everything was flawless.",
    },
    {
      name: "The Müller Family",
      country: "Germany",
      image: "/luxury_hotel.png",
      trip: "14 Days Family Adventure",
      review: "Our guide was amazing with the kids. The elephant safari in Yala was the highlight of our trip. Highly recommended!",
    },
    {
      name: "Emily R.",
      country: "Australia",
      image: "/luxury_hotel.png",
      trip: "Solo Cultural Discovery",
      review: "I felt so safe and well taken care of as a solo traveler. The cultural deep-dive in Kandy and Sigiriya was unforgettable.",
    }
  ];

  return (
    <section className={`section ${styles.storiesSection}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Testimonials</span>
          <h2 className={styles.heading}>Traveler Stories</h2>
          <div className={styles.reviewPlatforms}>
            <span className={styles.platformBadge}>Google: 4.9/5</span>
            <span className={styles.platformBadge}>TripAdvisor: 5.0/5</span>
          </div>
        </div>

        <div className={styles.grid}>
          {stories.map((story, i) => (
            <motion.div 
              key={i}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className={styles.imageWrapper}>
                <img src={story.image} alt={story.name} className={styles.image} />
                <div className={styles.instagramOverlay}>
                  <div className={styles.authorInfo}>
                    <div className={styles.authorDetails}>
                      <h4>{story.name}</h4>
                      <span><MapPin size={12}/> {story.country}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.stars}>
                  <Star fill="#C9A14A" color="#C9A14A" size={14} />
                  <Star fill="#C9A14A" color="#C9A14A" size={14} />
                  <Star fill="#C9A14A" color="#C9A14A" size={14} />
                  <Star fill="#C9A14A" color="#C9A14A" size={14} />
                  <Star fill="#C9A14A" color="#C9A14A" size={14} />
                </div>
                <span className={styles.tripTag}>{story.trip}</span>
                <p className={styles.reviewText}>"{story.review}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

