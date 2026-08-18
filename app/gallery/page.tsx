import fs from "fs";
import path from "path";
import GalleryGrid from "./GalleryGrid";
import styles from "./gallery.module.css";

export const metadata = {
  title: "Guest Gallery - GR Holiday",
  description: "Memories from our happy guests touring Sri Lanka with our drivers.",
};

interface Album {
  id: string;
  title: string;
  subtitle: string;
  folder: string;
  cover: string;
  images: string[];
}

function readImagesFromDir(dirName: string): string[] {
  const dir = path.join(process.cwd(), "public", dirName);
  try {
    const files = fs.readdirSync(dir);
    return files
      .filter((file) => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
      .sort()
      .map((file) => `/${dirName}/${file}`);
  } catch {
    return [];
  }
}

export default async function GalleryPage() {
  const albums: Album[] = [
    {
      id: "new-tour",
      title: "Latest Tour Highlights",
      subtitle: "Fresh memories from our most recent Sri Lanka adventures — August 2026",
      folder: "new",
      cover: "/new/tour-10.jpeg",
      images: readImagesFromDir("new"),
    },
    {
      id: "guest-stories",
      title: "Guest Stories",
      subtitle: "Heartwarming moments shared by our guests across their journeys",
      folder: "gallery",
      cover: "/gallery/PHOTO-2026-07-10-11-09-49.jpg",
      images: readImagesFromDir("gallery"),
    },
  ];

  const totalPhotos = albums.reduce((sum, a) => sum + a.images.length, 0);

  return (
    <main>
      <section className={styles.heroSection}>
        <div className={styles.heroBgPattern} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className={styles.heroBadge}>📸 {totalPhotos} Photos</span>
          <h1 className={styles.heroTitle}>Our Guest Gallery</h1>
          <p className={styles.heroSubtitle}>
            Glimpses of unforgettable memories and beautiful journeys across Sri Lanka
            with Grand Royal Holidays.
          </p>
        </div>
      </section>

      <GalleryGrid albums={albums} />
    </main>
  );
}
