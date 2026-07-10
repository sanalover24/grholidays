"use client";
import { motion } from "framer-motion";
import styles from "./Gallery.module.css";
import { useState } from "react";

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Beach", "Culture", "Wildlife", "Adventure", "Hotels"];

  const images = [
    { src: "/galle_fort.png", cat: "Culture", aspect: "tall" },
    { src: "/train_journey.png", cat: "Beach", aspect: "wide" },
    { src: "/luxury_van.png", cat: "Wildlife", aspect: "square" },
    { src: "/tea_estate.png", cat: "Culture", aspect: "square" },
    { src: "/luxury_van.png", cat: "Hotels", aspect: "tall" },
    { src: "/galle_fort.png", cat: "Adventure", aspect: "wide" },
  ];

  const filteredImages = filter === "All" ? images : images.filter(img => img.cat === filter);

  return (
    <section className={`section ${styles.gallerySection}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Memories</span>
          <h2 className={styles.heading}>Sri Lanka in Frames</h2>
          
          <div className={styles.filters}>
            {filters.map((f, i) => (
              <button 
                key={i} 
                className={`${styles.filterBtn} ${filter === f ? styles.active : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.masonry}>
          {filteredImages.map((img, i) => (
            <motion.div 
              key={i}
              className={`${styles.masonryItem} ${styles[img.aspect]}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <img src={img.src} alt={img.cat} className={styles.image} />
              <div className={styles.overlay}>
                <span>{img.cat}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

