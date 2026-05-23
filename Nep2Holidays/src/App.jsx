export default function App() {
  return (
    <div style={{ fontFamily: "Arial", background: "#fafafa" }}>
      
      {/* Header */}
      <header style={{
        padding: 20,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
      }}>
        <h1 style={{ margin: 0 }}>Nep2Holidays</h1>
        <a 
          href="https://wa.me/977XXXXXXXXX"
          style={{
            background: "#25D366",
            color: "white",
            padding: "10px 15px",
            borderRadius: 8,
            textDecoration: "none"
          }}
        >
          Book on WhatsApp
        </a>
      </header>

      {/* Hero */}
      <section style={{
        textAlign: "center",
        padding: 80,
        background: "linear-gradient(to right, #000, #333)",
        color: "white"
      }}>
        <h2 style={{ fontSize: 40 }}>Explore Nepal Like Never Before</h2>
        <p>Tours • Hotels • Vehicle Rentals • Custom Travel Packages</p>
      </section>

      {/* Services */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 20,
        padding: 40
      }}>
        
        <div style={{ padding: 20, background: "white", borderRadius: 10 }}>
          <h3>🏔️ Tours</h3>
          <p>Explore the best destinations in Nepal.</p>
        </div>

        <div style={{ padding: 20, background: "white", borderRadius: 10 }}>
          <h3>🏨 Hotels</h3>
          <p>Trusted stays across all major cities.</p>
        </div>

        <div style={{ padding: 20, background: "white", borderRadius: 10 }}>
          <h3>🚗 Vehicles</h3>
          <p>Easy transport for your entire journey.</p>
        </div>

      </section>

      {/* CTA */}
      <section style={{
        textAlign: "center",
        padding: 50,
        background: "#fff"
      }}>
        <h2>Plan Your Trip Today</h2>
        <a 
          href="https://wa.me/977XXXXXXXXX"
          style={{
            display: "inline-block",
            marginTop: 20,
            padding: "12px 20px",
            background: "black",
            color: "white",
            borderRadius: 8,
            textDecoration: "none"
          }}
        >
          Start Booking
        </a>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        padding: 20,
        background: "#111",
        color: "white"
      }}>
        © 2026 Nep2Holidays
      </footer>

    </div>
  );
}
