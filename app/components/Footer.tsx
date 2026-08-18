"use client";
import styles from "./Footer.module.css";
import Link from "next/link";
import { useEffect } from "react";

export default function Footer() {
  useEffect(() => {
    if (document.getElementById("TA_excellent551") && !document.getElementById("ta-script-footer")) {
      const script = document.createElement("script");
      script.id = "ta-script-footer";
      script.src = "https://www.jscache.com/wejs?wtype=excellent&uniq=551&locationId=34549572&lang=en_US&display_version=2";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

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
              <a href="https://www.facebook.com/share/19FA1wBzSt/?mibextid=wwXIfr" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/grand_royal_holidays?igsh=MTR4MG12bno5bWx1Mw%3D%3D&utm_source=qr" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://www.tiktok.com/@grandroyalholidays?_r=1&_t=ZS-9889ITWaS9t" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
                <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c0 1.63-.51 3.26-1.5 4.54-1.25 1.63-3.19 2.58-5.26 2.64-2.14.07-4.3-.64-5.87-2.07-1.56-1.42-2.39-3.52-2.31-5.63.07-1.92.93-3.79 2.37-5.1 1.4-1.28 3.32-1.99 5.25-1.99.11 0 .22 0 .33.01v4.06c-1.39-.14-2.8.29-3.79 1.25-.97.94-1.42 2.38-1.24 3.73.2 1.51 1.34 2.8 2.78 3.19 1.46.39 3.09.05 4.18-.94.97-.88 1.49-2.23 1.49-3.57V0h3.5z"/>
                </svg>
              </a>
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
            <div id="TA_excellent551" className="TA_excellent">
              <ul id="jtqX6bX" className="TA_links X43JZfN">
                <li id="nMcYSPJLYCB" className="ge2Dor84">
                  <a target="_blank" href="https://www.tripadvisor.com/Attraction_Review-g297897-d34549572-Reviews-Grand_Royal_Holidays-Negombo_Western_Province.html">
                    <img src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg" alt="TripAdvisor" className="widEXCIMG" id="CDSWIDEXCLOGO"/>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
