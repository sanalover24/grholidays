export default function PrivacyPage() {
  return (
    <main className="bg-light" style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        <h1 style={{ fontFamily: "var(--font-cinzel)", fontSize: "3rem", marginBottom: "1rem", color: "var(--color-dark)" }}>Privacy Policy</h1>
        <p style={{ color: "var(--color-text)", fontSize: "1.1rem", marginBottom: "3rem" }}>Last updated: July 2026</p>
        
        <div style={{ backgroundColor: "#fff", padding: "3rem", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.03)", color: "var(--color-text)", lineHeight: "1.8" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", marginBottom: "1rem" }}>1. Information Collection</h2>
          <p style={{ marginBottom: "2rem" }}>We collect information you provide directly to us, such as when you request a quote, book a tour, or communicate with us. This may include your name, email address, phone number, and passport details required for bookings.</p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", margin: "2rem 0 1rem" }}>2. Use of Information</h2>
          <p style={{ marginBottom: "2rem" }}>We use the information we collect to provide, maintain, and improve our services, process your transactions, and send you technical notices and support messages.</p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", margin: "2rem 0 1rem" }}>3. Data Security</h2>
          <p style={{ marginBottom: "2rem" }}>We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, or destruction.</p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", margin: "2rem 0 1rem" }}>4. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at grandroyalholiday@gmail.com.</p>
        </div>
      </div>
    </main>
  );
}
