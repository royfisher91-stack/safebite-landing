import "./App.css";

export default function App() {
  return (
    <main className="page">
      <nav className="nav">
        <div className="brand">
          <div className="logo">SB</div>
          <span>SafeBite</span>
        </div>
        <a href="mailto:hello@safebiteapp.co.uk">Contact</a>
      </nav>

      <section className="hero">
        <div className="heroText">
          <p className="badge">Launching soon</p>

          <h1>Scan food. Know what’s safe.</h1>

          <p className="subtitle">
            SafeBite helps families check ingredients, allergens, safer
            alternatives and supermarket prices before buying.
          </p>

          <div className="actions">
            <a className="primary" href="mailto:hello@safebiteapp.co.uk">
              Join early access
            </a>
            <a className="secondary" href="#features">
              See features
            </a>
          </div>

          <p className="note">
            Built for food safety, allergy awareness and smarter shopping.
          </p>
        </div>

        <div className="phoneMockup">
          <div className="phoneTop"></div>
          <div className="scanCard">
            <span>Product result</span>
            <h2>Safe</h2>
            <p>No flagged allergens found from available data.</p>
          </div>
          <div className="miniGrid">
            <div>
              <strong>£1.25</strong>
              <span>Best price</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Alternatives</span>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="feature">
          <h3>Barcode checks</h3>
          <p>Scan or search products and get clear Safe, Caution or Avoid results.</p>
        </div>

        <div className="feature">
          <h3>Ingredient reasoning</h3>
          <p>See simple explanations for ingredients, allergens and warning flags.</p>
        </div>

        <div className="feature">
          <h3>Price comparison</h3>
          <p>Compare supermarket offers and find safer or cheaper alternatives.</p>
        </div>
      </section>

      <section className="disclaimer">
        <h2>Important safety note</h2>
        <p>
          SafeBite is not medical advice. Always check product packaging,
          allergen labels and professional guidance where needed.
        </p>
      </section>

      <footer>
        <span>© 2026 SafeBite</span>
        <a href="mailto:hello@safebiteapp.co.uk">hello@safebiteapp.co.uk</a>
      </footer>
    </main>
  );
}