import React from 'react';
import styles from './TourDetailsLayout.module.css';
import TourHero from './TourHero';
import TourOverview from './TourOverview';
import TourItinerary, { DayItinerary } from './TourItinerary';
import TourSidebar from './TourSidebar';

interface TourDetailsLayoutProps {
  heroData: {
    title: string;
    imageSrc: string;
    duration: string;
    location: string;
    groupSize?: string;
  };
  overviewData: {
    text: string;
    highlights: string[];
  };
  itineraryData: DayItinerary[];
}

export default function TourDetailsLayout({ heroData, overviewData, itineraryData }: TourDetailsLayoutProps) {
  return (
    <div className={styles.pageContainer}>
      <TourHero {...heroData} />
      
      <div className={styles.contentWrapper}>
        <div className={styles.mainContent}>
          <TourOverview 
            overviewText={overviewData.text} 
            highlights={overviewData.highlights} 
          />
          <TourItinerary itinerary={itineraryData} />
        </div>
        
        <div className={styles.sidebarContent}>
          <TourSidebar />
        </div>
      </div>
    </div>
  );
}
