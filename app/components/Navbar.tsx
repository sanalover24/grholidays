"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Navbar.module.css";
import { Menu, X, ChevronDown, Search, MessageSquare } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileToursOpen, setMobileToursOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <img src="/grholidays_transparent.png" alt="Grand Royal Holidays" className={styles.logoImage} />
        </Link>
        
        <div className={styles.desktopLinks}>
          <Link href="/">Home</Link>
          <div className={styles.dropdownContainer}>
            <Link href="/tours" className={styles.dropdownTrigger}>
              Tours <ChevronDown size={14} />
            </Link>
            <div className={styles.dropdownMenu}>
              <Link href="/tours/chalo-colombo">Chalo Colombo, Haalo Sri Lanka</Link>
              <Link href="/tours/beach">Beach Tours</Link>
              <Link href="/tours/cultural">Cultural Tours</Link>
              <Link href="/tours/adventure">Adventure Tours</Link>
              <Link href="/tours/wildlife">Wildlife Tours</Link>
              <Link href="/tours/ayurvedic">Ayurvedic Tours</Link>
              <Link href="/tours/hill-country">Hill Country Tours</Link>
              <Link href="/tours/honeymoon">Honeymoon Tours</Link>
              <Link href="/tours/family">Family Tours</Link>
              <Link href="/tours/golf">Golf Tours</Link>
              <Link href="/tours/ramayana">Ramayana Tours</Link>
            </div>
          </div>
          <Link href="/destinations">Destinations</Link>
          <Link href="/experiences">Experiences</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className={styles.navActions}>
          <button className={styles.iconBtn}>
            <Search size={20} />
          </button>
          <Link href="/booking" className={styles.inquireBtn}>
            <MessageSquare size={16} /> Book Now
          </Link>
          <button className={styles.hamburgerBtn} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu size={28} strokeWidth={1.5} />
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className={styles.mobileMenuOverlay}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.mobileMenuHeader}>
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <img src="/grholidays_transparent.png" alt="Grand Royal Holidays" className={styles.mobileLogo} />
              </Link>
              <button className={styles.iconBtn} onClick={() => setMobileMenuOpen(false)} style={{ background: 'transparent' }}>
                <X size={32} />
              </button>
            </div>
            
            <div className={styles.mobileNavLinks}>
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <div className={styles.mobileDropdown}>
                <button 
                  className={styles.mobileDropdownTitle} 
                  onClick={() => setMobileToursOpen(!mobileToursOpen)}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0 }}
                >
                  Tours <ChevronDown size={20} style={{ transform: mobileToursOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
                </button>
                <AnimatePresence>
                  {mobileToursOpen && (
                    <motion.div 
                      className={styles.mobileDropdownLinks}
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: 'auto', opacity: 1, marginTop: '1rem' }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <Link href="/tours/chalo-colombo" onClick={() => setMobileMenuOpen(false)}>Chalo Colombo</Link>
                      <Link href="/tours/beach" onClick={() => setMobileMenuOpen(false)}>Beach Tours</Link>
                      <Link href="/tours/cultural" onClick={() => setMobileMenuOpen(false)}>Cultural Tours</Link>
                      <Link href="/tours/adventure" onClick={() => setMobileMenuOpen(false)}>Adventure Tours</Link>
                      <Link href="/tours/wildlife" onClick={() => setMobileMenuOpen(false)}>Wildlife Tours</Link>
                      <Link href="/tours/ayurvedic" onClick={() => setMobileMenuOpen(false)}>Ayurvedic Tours</Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Link href="/destinations" onClick={() => setMobileMenuOpen(false)}>Destinations</Link>
              <Link href="/experiences" onClick={() => setMobileMenuOpen(false)}>Experiences</Link>
              <Link href="/gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            </div>
            
            <div className={styles.mobileActions}>
               <Link href="/booking" className={styles.mobileBookBtn} onClick={() => setMobileMenuOpen(false)}>
                 <MessageSquare size={18} /> Book Your Tour
               </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
