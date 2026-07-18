import styles from "../page.module.css";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FAQPage() {
  return (
    <main className="bg-light" style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        <h1 style={{ fontFamily: "var(--font-cinzel)", fontSize: "3rem", marginBottom: "1rem", color: "var(--color-dark)" }}>Frequently Asked Questions</h1>
        <p style={{ color: "var(--color-text)", fontSize: "1.1rem", marginBottom: "3rem" }}>Find answers to common questions about our luxury tours and booking process.</p>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {[
            { q: "How far in advance should I book my tour?", a: "We recommend booking at least 2-3 months in advance, especially during peak seasons (December to March and July to August) to ensure availability at premium properties." },
            { q: "Are international flights included?", a: "Our packages cover all ground transportation, accommodation, and specified activities in Sri Lanka. International flights are to be arranged by the guests." },
            { q: "Can I customize an existing itinerary?", a: "Absolutely! All our luxury tours are fully customizable. Our travel specialists will work closely with you to tailor the journey to your exact preferences." },
            { q: "What is your cancellation policy?", a: "Cancellation policies vary depending on the properties booked. Generally, cancellations made 30 days prior to arrival are fully refundable, minus a small administrative fee." }
          ].map((item, i) => (
            <div key={i} style={{ backgroundColor: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.3rem", color: "var(--color-dark)", marginBottom: "0.8rem" }}>{item.q}</h3>
              <p style={{ color: "var(--color-text)", lineHeight: "1.6" }}>{item.a}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "4rem", textAlign: "center", padding: "3rem", backgroundColor: "#fff", borderRadius: "12px", border: "1px solid var(--color-secondary)" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", marginBottom: "1rem" }}>Still have questions?</h2>
          <p style={{ color: "var(--color-text)", marginBottom: "2rem" }}>Our travel experts are ready to assist you in planning your perfect getaway.</p>
          <Link href="/contact" className="btn btn-primary">
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}
