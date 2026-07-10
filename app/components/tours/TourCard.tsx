'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, MapPin } from 'lucide-react';
import styles from './TourCard.module.css';
import { TourPackage } from '../../data/toursData';

interface TourCardProps {
  tour: TourPackage;
}

export default function TourCard({ tour }: TourCardProps) {
  return (
    <Link href={`/tours/${tour.slug}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={tour.imageSrc} alt={tour.title} className={styles.image} />
        <div className={styles.overlay} />
        {tour.price && (
          <div className={styles.priceTag}>
            {tour.price}
          </div>
        )}
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{tour.title}</h3>
        <div className={styles.details}>
          <div className={styles.detailItem}>
            <Clock size={16} className={styles.icon} />
            <span>{tour.duration}</span>
          </div>
          <div className={styles.detailItem}>
            <MapPin size={16} className={styles.icon} />
            <span>{tour.location}</span>
          </div>
        </div>
        <div className={styles.footer}>
          <span className={styles.exploreText}>Explore Tour</span>
          <span className={styles.arrow}>→</span>
        </div>
      </div>
    </Link>
  );
}
