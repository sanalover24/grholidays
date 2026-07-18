import { CreditCard, Banknote, ShieldCheck } from "lucide-react";

export default function PaymentPage() {
  return (
    <main className="bg-light" style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        <h1 style={{ fontFamily: "var(--font-cinzel)", fontSize: "3rem", marginBottom: "1rem", color: "var(--color-dark)" }}>Payment Methods</h1>
        <p style={{ color: "var(--color-text)", fontSize: "1.1rem", marginBottom: "3rem" }}>Secure, reliable, and convenient payment options for your luxury journey.</p>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          <div style={{ backgroundColor: "#fff", padding: "2.5rem", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.03)", display: "flex", gap: "2rem", alignItems: "flex-start" }}>
            <div style={{ backgroundColor: "var(--color-secondary)", padding: "1rem", borderRadius: "50%", color: "#fff" }}>
              <CreditCard size={32} />
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", marginBottom: "0.5rem" }}>Credit & Debit Cards</h2>
              <p style={{ color: "var(--color-text)", lineHeight: "1.6" }}>We accept all major international credit and debit cards, including Visa, MasterCard, and American Express. Payments are processed through our secure encrypted gateway.</p>
            </div>
          </div>

          <div style={{ backgroundColor: "#fff", padding: "2.5rem", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.03)", display: "flex", gap: "2rem", alignItems: "flex-start" }}>
            <div style={{ backgroundColor: "var(--color-secondary)", padding: "1rem", borderRadius: "50%", color: "#fff" }}>
              <Banknote size={32} />
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", marginBottom: "0.5rem" }}>Bank Wire Transfer</h2>
              <p style={{ color: "var(--color-text)", lineHeight: "1.6" }}>For large bookings, you may opt for a direct bank transfer to our corporate account. Transfer details will be provided upon confirmation of your itinerary.</p>
            </div>
          </div>

          <div style={{ backgroundColor: "#fff", padding: "2.5rem", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.03)", display: "flex", gap: "2rem", alignItems: "flex-start" }}>
            <div style={{ backgroundColor: "var(--color-secondary)", padding: "1rem", borderRadius: "50%", color: "#fff" }}>
              <ShieldCheck size={32} />
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--color-dark)", marginBottom: "0.5rem" }}>Secure Transactions</h2>
              <p style={{ color: "var(--color-text)", lineHeight: "1.6" }}>Your security is our priority. All transactions are protected by industry-standard SSL encryption and 3D Secure authentication to ensure your data is always safe.</p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
