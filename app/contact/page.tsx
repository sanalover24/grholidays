import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import styles from "./contact.module.css";

export const metadata = {
  title: "Contact Us - GR Holiday",
  description: "Get in touch with GR Holiday for your perfect Sri Lankan getaway.",
};

export default function ContactPage() {
  return (
    <main>
      <section className={styles.heroSection}>
        <div className="container">
          <h1 className={styles.heroTitle}>Get in Touch</h1>
          <p className={styles.heroSubtitle}>
            Have a question about our tours or want to customize your holiday? We'd love to hear from you. Drop us a message!
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={styles.contactLayout}>
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
