import React from 'react';
import { notFound } from 'next/navigation';
import { toursData, TourPackage } from '../../data/toursData';
import CategoryHero from '../../components/tours/CategoryHero';
import TourGrid from '../../components/tours/TourGrid';
import TourDetailsLayout from '../../components/tour-details/TourDetailsLayout';

interface SlugPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function DynamicTourPage({ params }: SlugPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  // 1. Check if the slug is a Category
  const categoryData = toursData[slug];
  if (categoryData) {
    return (
      <main>
        <CategoryHero 
          title={categoryData.title}
          imageSrc={categoryData.heroImage}
          description={categoryData.description}
        />
        <TourGrid tours={categoryData.packages} />
      </main>
    );
  }

  // 2. Check if the slug is an Individual Tour Package
  let foundTour: TourPackage | null = null;
  for (const catKey in toursData) {
    const category = toursData[catKey];
    const match = category.packages.find((p) => p.slug === slug);
    if (match) {
      foundTour = match;
      break;
    }
  }

  if (foundTour) {
    // Map the tour data to the layout's expected format
    const heroData = {
      title: foundTour.title,
      imageSrc: foundTour.imageSrc,
      duration: foundTour.duration,
      location: foundTour.location,
      groupSize: foundTour.groupSize,
    };

    return (
      <main>
        <TourDetailsLayout
          heroData={heroData}
          overviewData={foundTour.overview}
          itineraryData={foundTour.itinerary}
        />
      </main>
    );
  }

  // 3. If neither category nor tour is found
  notFound();
}
