"use client";
import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container`}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <img src="/grholidays_transparent.png" alt="Grand Royal Holidays" className={styles.logoImage} />
            </Link>
            <p className={styles.desc}>
              Crafting unforgettable luxury journeys and immersive experiences across Sri Lanka.
            </p>
            <div className={styles.socials}>
              <a href="#">FB</a>
              <a href="#">IG</a>
              <a href="#">X</a>
              <a href="#">YT</a>
            </div>
          </div>

          <div className={styles.linkCol}>
            <h4>Quick Links</h4>
            <Link href="/about">About Us</Link>
            <Link href="/tours">Tour Packages</Link>
            <Link href="/destinations">Destinations</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className={styles.linkCol}>
            <h4>Support</h4>
            <Link href="/faq">FAQ</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/payment">Payment Methods</Link>
          </div>

          <div className={styles.newsletterCol}>
            <h4>Newsletter</h4>
            <p>Subscribe to get special offers and travel inspiration.</p>
            <form className={styles.form}>
              <input type="email" placeholder="Your email address" />
              <button type="button" className="btn btn-secondary">Subscribe</button>
            </form>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>&copy; {new Date().getFullYear()} Grand Royal Holidays. All Rights Reserved.</p>
          <div className={styles.awards}>
            <span>Rated Excellent on TripAdvisor</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
