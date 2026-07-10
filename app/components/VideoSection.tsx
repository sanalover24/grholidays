"use client";
import styles from "./VideoSection.module.css";
import { Play } from "lucide-react";

export default function VideoSection() {
  return (
    <section className={`section ${styles.videoSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.videoWrapper}>
          <img 
            src="/hero_beach.png" 
            alt="Sri Lanka Cinematic" 
            className={styles.poster} 
          />
          <div className={styles.overlay}>
            <button className={styles.playBtn}>
              <Play fill="#0F3D3E" color="#0F3D3E" size={32} />
            </button>
            <h2 className={styles.heading}>See Sri Lanka Before You Visit</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
