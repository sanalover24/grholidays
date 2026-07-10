"use client";
import { motion } from "framer-motion";
import styles from "./FeaturedTours.module.css";
import { Clock, MapPin, Star, Hotel } from "lucide-react";

export default function FeaturedTours() {
  const tours = [
    {
      title: "7 Days Luxury Escape",
      image: "/sri_lankan_food.png",
      price: "$2,400",
      duration: "7 Days",
      locations: "Colombo, Kandy, Galle",
      hotels: "5 Star Luxury",
      rating: "5.0",
      highlights: ["Private Helicopter Transfer", "Luxury Spa", "Gourmet Dining"]
    },
    {
      title: "10 Days Cultural Discovery",
      image: "/galle_fort.png",
      price: "$3,100",
      duration: "10 Days",
      locations: "Cultural Triangle, Kandy",
      hotels: "Premium Heritage",
      rating: "4.9",
      highlights: ["Sigiriya Rock", "Temple of Tooth", "Village Tour"]
    },
    {
      title: "14 Days Complete Sri Lanka",
      image: "/culture_temple.png",
      price: "$4,500",
      duration: "14 Days",
      locations: "All Major Attractions",
      hotels: "5 Star Luxury & Boutique",
      rating: "5.0",
      highlights: ["Yala Safari", "Tea Trails", "Whale Watching"]
    }
  ];

  return (
    <section className={`section ${styles.tours}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Curated Journeys</span>
          <h2 className={styles.heading}>Featured Tour Packages</h2>
        </div>

        <div className={styles.grid}>
          {tours.map((tour, i) => (
            <motion.div 
              key={i}
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <div className={styles.imageWrapper}>
                <img src={tour.image} alt={tour.title} className={styles.image} />
                <div className={styles.priceTag}>From {tour.price}</div>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.metaTop}>
                  <span className={styles.metaItem}><Clock size={14}/> {tour.duration}</span>
                  <span className={styles.metaItem}><Star size={14} fill="#C9A14A" color="#C9A14A"/> {tour.rating}</span>
                </div>
                <h3 className={styles.cardTitle}>{tour.title}</h3>
                
                <div className={styles.detailsList}>
                  <div className={styles.detailRow}><MapPin size={16} color="#1F8AA6"/> <span>{tour.locations}</span></div>
                  <div className={styles.detailRow}><Hotel size={16} color="#1F8AA6"/> <span>{tour.hotels}</span></div>
                </div>

                <div className={styles.highlights}>
                  {tour.highlights.map((h, idx) => (
                    <span key={idx} className={styles.highlightBadge}>{h}</span>
                  ))}
                </div>

                <button className={`btn btn-primary ${styles.bookBtn}`}>Book Now</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

