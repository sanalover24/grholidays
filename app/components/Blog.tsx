"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./Blog.module.css";
import { ArrowRight, Calendar } from "lucide-react";

export default function Blog() {
  const posts = [
    { title: "Best Time To Visit Sri Lanka", cat: "Travel Guide", date: "Oct 12, 2024", image: "/galle_fort.png" },
    { title: "The Ultimate Packing Guide", cat: "Tips", date: "Sep 28, 2024", image: "/tea_estate.png" },
    { title: "Hidden Gems in the Hill Country", cat: "Destinations", date: "Sep 15, 2024", image: "/luxury_hotel.png" }
  ];

  return (
    <section className={`section ${styles.blogSection}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Insights</span>
          <h2 className={styles.heading}>Travel Stories & Guides</h2>
        </div>

        <div className={styles.grid}>
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className={styles.imageWrapper}>
                <img src={post.image} alt={post.title} className={styles.image} />
                <span className={styles.category}>{post.cat}</span>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.meta}>
                  <Calendar size={14}/> {post.date}
                </div>
                <h3>{post.title}</h3>
                <Link href="/blog" className={styles.readMore}>
                  Read Article <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

