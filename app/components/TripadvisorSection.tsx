"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, ArrowRight, Quote, Shield, Globe, Heart, Award } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import styles from "./TripadvisorSection.module.css";

const TRIPADVISOR_URL =
  "https://www.tripadvisor.com/Attraction_Review-g297897-d34549572-Reviews-Grand_Royal_Holidays-Negombo_Western_Province.html";

const reviews = [
  {
    text: "We had an amazing 11-day trip to Sri Lanka, and a huge part of that was thanks to our tour guide, Fasran, and Grand Royal Holidays. Fasran is extremely professional, soft-spoken, and genuinely caring. He guided us throughout the journey, took us to wonderful places, and made sure every day was memorable. He's also an excellent photographer who captured some beautiful moments for us.",
    title: "Best Srilanka Holiday Experience",
    author: "Bhavik P",
    location: "Surat, India",
    date: "May 2026",
    rating: 5,
  },
  {
    text: "We visited Sri Lanka through Grand Royal Holidays, and our guide, Fasran, was excellent. He took us to so many wonderful places and made sure we experienced the best of Sri Lanka. He was also incredibly helpful in taking great photos of us at every location, which made our trip even more special. Thank you for the wonderful experience! Highly recommended.",
    title: "Fantastic Trip",
    author: "Vidul",
    location: "Tripadvisor Member",
    date: "2026",
    rating: 5,
  },
  {
    text: "A big thank you to our trip manager Mr. Fasran for making our trip so enjoyable. Everything was well organized, and your support and friendly nature made the experience truly memorable. Highly recommended! Thanks to Grand Royal Holidays!",
    title: "Memorable",
    author: "Tanvi P",
    location: "Tripadvisor Member",
    date: "2026",
    rating: 5,
  },
];

const trustStats = [
  { value: "5.0", label: "Rating", icon: <Star size={18} /> },
  { value: "100%", label: "Recommend", icon: <Heart size={18} /> },
  { value: "3", label: "Reviews", icon: <Award size={18} /> },
  { value: "24/7", label: "Support", icon: <Globe size={18} /> },
];

export default function TripadvisorSection() {
  return (
    <section id="tripadvisor-reviews" className={styles.section}>
      {/* Decorative background elements */}
      <div className={styles.bgOrb1} />
      <div className={styles.bgOrb2} />

      <div className={styles.container}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={styles.header}
        >
          <span className={styles.badge}>
            <Shield size={14} /> Verified Reviews
          </span>
          <h2 className={styles.title}>
            Trusted by Travelers Worldwide
          </h2>
          <p className={styles.subtitle}>
            Read genuine reviews from our guests on Tripadvisor or share your own
            experience after your journey with Grand Royal Holidays.
          </p>
        </motion.div>

        {/* Main Two-Column Layout */}
        <div className={styles.mainGrid}>
          {/* Left: TripAdvisor Hero Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={styles.heroCard}
          >
            <div className={styles.heroCardInner}>
              {/* TripAdvisor Logo + Rating */}
              <div className={styles.taLogoBlock}>
                <div className={styles.taOwlWrap}>
                  <Image
                    src="/tripadvisor-logo-real.svg"
                    alt="Tripadvisor"
                    width={56}
                    height={56}
                    className={styles.taOwl}
                  />
                </div>
                <div className={styles.taInfo}>
                  <span className={styles.taName}>Tripadvisor</span>
                  <div className={styles.taRatingRow}>
                    <span className={styles.taScore}>5.0</span>
                    <div className={styles.taStars}>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className={styles.taStarCircle}>
                          <Star size={11} fill="#fff" color="#fff" strokeWidth={0} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <span className={styles.taExcellent}>Excellent</span>
                </div>
              </div>

              {/* Divider */}
              <div className={styles.heroDivider} />

              {/* Stats Grid */}
              <div className={styles.statsGrid}>
                {trustStats.map((stat, i) => (
                  <div key={i} className={styles.statItem}>
                    <span className={styles.statValue}>{stat.value}</span>
                    <span className={styles.statLabel}>
                      {stat.icon} {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className={styles.heroDivider} />

              {/* QR Code + CTA */}
              <div className={styles.qrBlock}>
                <div className={styles.qrWrap}>
                  <Image
                    src="/tripadvisor-qr.png"
                    alt="Scan to view on Tripadvisor"
                    width={100}
                    height={100}
                    className={styles.qrImage}
                  />
                </div>
                <div className={styles.qrText}>
                  <p className={styles.qrLabel}>Scan to view our profile</p>
                  <Link href={TRIPADVISOR_URL} target="_blank" className={styles.ctaBtn}>
                    View on Tripadvisor <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Reviews Column */}
          <div className={styles.reviewsColumn}>
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 * i + 0.2 }}
                className={styles.reviewCard}
              >
                <div className={styles.reviewQuote}>
                  <Quote size={20} />
                </div>
                <div className={styles.reviewStars}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={14}
                      fill="#34E0A1"
                      color="#34E0A1"
                    />
                  ))}
                  <span className={styles.reviewDate}>{review.date}</span>
                </div>
                <h4 className={styles.reviewTitle}>{review.title}</h4>
                <p className={styles.reviewText}>&ldquo;{review.text}&rdquo;</p>
                <div className={styles.reviewAuthor}>
                  <div className={styles.reviewAvatar}>
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <span className={styles.reviewName}>{review.author}</span>
                    <span className={styles.reviewLocation}>{review.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Write a Review CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Link
                href={TRIPADVISOR_URL}
                target="_blank"
                className={styles.writeReviewBtn}
              >
                <Image
                  src="/tripadvisor-logo-real.svg"
                  alt=""
                  width={22}
                  height={22}
                  className={styles.writeReviewOwl}
                />
                Write a Review on Tripadvisor
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* TripAdvisor widget script (hidden, for SEO/widget functionality) */}
      <div style={{ display: "none" }}>
        <div id="TA_rated717" className="TA_rated">
          <ul id="PZXBCVkmjzdZ" className="TA_links dltYrf">
            <li id="QnnJfydtGi" className="IpYJa3">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={TRIPADVISOR_URL}
              >
                <img
                  src="https://www.tripadvisor.com/img/cdsi/img2/badges/ollie-11424-2.gif"
                  alt="TripAdvisor"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <Script
        src="https://www.jscache.com/wejs?wtype=rated&uniq=717&locationId=34549572&lang=en_US&display_version=2"
        strategy="lazyOnload"
      />
    </section>
  );
}
