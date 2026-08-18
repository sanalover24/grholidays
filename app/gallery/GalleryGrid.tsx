"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Camera, Images, ChevronDown } from "lucide-react";
import Lightbox from "./Lightbox";
import styles from "./gallery.module.css";

interface Album {
  id: string;
  title: string;
  subtitle: string;
  folder: string;
  cover: string;
  images: string[];
}

interface GalleryGridProps {
  albums: Album[];
}

export default function GalleryGrid({ albums }: GalleryGridProps) {
  const [activeAlbum, setActiveAlbum] = useState<string>("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(24);

  // Compute displayed images based on active tab
  const displayImages = useMemo(() => {
    if (activeAlbum === "all") {
      return albums.flatMap((a) => a.images);
    }
    const album = albums.find((a) => a.id === activeAlbum);
    return album ? album.images : [];
  }, [activeAlbum, albums]);

  const visibleImages = displayImages.slice(0, visibleCount);
  const hasMore = visibleCount < displayImages.length;

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);
  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % displayImages.length);
  const prevImage = () => setCurrentIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);

  const handleTabChange = (albumId: string) => {
    setActiveAlbum(albumId);
    setVisibleCount(24);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.04 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 260, damping: 22 },
    },
  };

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        {/* Album Tabs */}
        <div className={styles.tabBar}>
          <button
            className={`${styles.tab} ${activeAlbum === "all" ? styles.tabActive : ""}`}
            onClick={() => handleTabChange("all")}
          >
            <Images size={16} />
            All Photos
            <span className={styles.tabCount}>
              {albums.reduce((s, a) => s + a.images.length, 0)}
            </span>
          </button>
          {albums.map((album) => (
            <button
              key={album.id}
              className={`${styles.tab} ${activeAlbum === album.id ? styles.tabActive : ""}`}
              onClick={() => handleTabChange(album.id)}
            >
              <Camera size={16} />
              {album.title}
              <span className={styles.tabCount}>{album.images.length}</span>
            </button>
          ))}
        </div>

        {/* Active Album Description */}
        {activeAlbum !== "all" && (
          <motion.p
            key={activeAlbum}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={styles.albumDescription}
          >
            {albums.find((a) => a.id === activeAlbum)?.subtitle}
          </motion.p>
        )}

        {/* Photo count indicator */}
        <p className={styles.photoCountText}>
          Showing {visibleImages.length} of {displayImages.length} photos
        </p>

        {/* Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeAlbum}
            className={styles.galleryGrid}
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {visibleImages.map((src, index) => (
              <motion.div
                key={src}
                variants={itemVariants}
                className={styles.galleryItem}
                onClick={() => openLightbox(index)}
                layout
              >
                <Image
                  src={src}
                  alt={`Tour photo ${index + 1}`}
                  width={600}
                  height={600}
                  className={styles.galleryImage}
                  style={{ height: "auto" }}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className={styles.imageOverlay}>
                  <div className={styles.imageOverlayIcon}>
                    <Camera size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load More */}
        {hasMore && (
          <div className={styles.loadMoreWrap}>
            <button
              className={styles.loadMoreBtn}
              onClick={() => setVisibleCount((prev) => prev + 24)}
            >
              <ChevronDown size={18} />
              Load More Photos ({displayImages.length - visibleCount} remaining)
            </button>
          </div>
        )}

        {/* Lightbox - uses ALL images from current view for navigation */}
        <Lightbox
          images={displayImages}
          currentIndex={currentIndex}
          isOpen={lightboxOpen}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      </div>
    </section>
  );
}
