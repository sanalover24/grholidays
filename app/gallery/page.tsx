import fs from "fs";
import path from "path";
import GalleryGrid from "./GalleryGrid";
import styles from "./gallery.module.css";

export const metadata = {
  title: "Guest Gallery - GR Holiday",
  description: "Memories from our happy guests touring Sri Lanka with our drivers.",
};

export default async function GalleryPage() {
  // Read images from the public/gallery directory
  const galleryDir = path.join(process.cwd(), "public", "gallery");
  
  let imageFiles: string[] = [];
  try {
    const files = fs.readdirSync(galleryDir);
    // Filter for image files
    imageFiles = files
      .filter((file) => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
      .map((file) => `/gallery/${file}`);
  } catch (error) {
    console.error("Failed to read gallery directory:", error);
  }

  return (
    <main>
      <section className={styles.heroSection}>
        <div className="container">
          <h1 className={styles.heroTitle}>Our Happy Guests</h1>
          <p className={styles.heroSubtitle}>
            Glimpses of unforgettable memories and beautiful journeys across Sri Lanka with our dedicated drivers.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {imageFiles.length > 0 ? (
            <GalleryGrid images={imageFiles} />
          ) : (
            <p style={{ textAlign: "center", padding: "4rem 0" }}>
              No photos available in the gallery yet.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
