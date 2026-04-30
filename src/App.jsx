export default function App() {
  return (
    <div style={{
      fontFamily: "system-ui",
      background: "#EEF8F5",
      minHeight: "100vh",
      padding: "40px"
    }}>
      
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        
        <h1 style={{ fontSize: 48, color: "#3E8F7D" }}>
          SafeBite
        </h1>

        <p style={{ fontSize: 20 }}>
          Scan food. Know what’s safe.
        </p>

        <ul style={{ marginTop: 20, fontSize: 18 }}>
          <li>✔ Check allergens instantly</li>
          <li>✔ Understand ingredients clearly</li>
          <li>✔ Find safer alternatives</li>
        </ul>

        <div style={{ marginTop: 30 }}>
          <button style={{
            padding: "14px 28px",
            background: "#5FAF9D",
            border: "none",
            borderRadius: 12,
            color: "white",
            fontSize: 16,
            cursor: "pointer"
          }}>
            Coming Soon
          </button>
        </div>

        <p style={{ marginTop: 20 }}>
          Contact: hello@safebiteapp.co.uk
        </p>

      </div>
    </div>
  );
}