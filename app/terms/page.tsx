export default function TermsPage() {
  return (
    <main className="bg-light" style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        <h1 style={{ fontFamily: "var(--font-cinzel)", fontSize: "3rem", marginBottom: "1rem", color: "var(--color-dark)" }}>Terms & Conditions</h1>
        <p style={{ color: "var(--color-text)", fontSize: "1.1rem", marginBottom: "3rem" }}>Last updated: July 2026</p>
        
        <div style={{ backgroundColor: "#fff", padding: "3rem", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.03)", color: "var(--color-text)", lineHeight: "1.8" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", marginBottom: "1rem" }}>1. Agreement to Terms</h2>
          <p style={{ marginBottom: "2rem" }}>By accessing and using our website and services, you agree to be bound by these Terms and Conditions. Grand Royal Holidays reserves the right to modify these terms at any time without prior notice.</p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", margin: "2rem 0 1rem" }}>2. Bookings & Payments</h2>
          <p style={{ marginBottom: "2rem" }}>A deposit of 30% is required to secure your booking. The remaining balance must be paid 30 days prior to your arrival. For bookings made within 30 days of travel, full payment is required at the time of booking.</p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", margin: "2rem 0 1rem" }}>3. Cancellations & Refunds</h2>
          <p style={{ marginBottom: "2rem" }}>Cancellations must be made in writing. Refunds are subject to our cancellation policy and the policies of our partner hotels and service providers.</p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", margin: "2rem 0 1rem" }}>4. Travel Insurance</h2>
          <p>We strongly recommend that all guests purchase comprehensive travel insurance covering trip cancellation, medical expenses, and personal liability before traveling to Sri Lanka.</p>
        </div>
      </div>
    </main>
  );
}
